'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, type RegisterInput } from '@/lib/validators'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function RegisterForm() {
  const [error, setError] = useState('')
  const router = useRouter()
  const { register: registerUser, isLoading } = useAuthStore()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  })
  
  const onSubmit = async (data: RegisterInput) => {
    try {
      setError('')
      
      const result = await registerUser(data.name, data.email, data.password, data.role)
      
      if (!result.success) {
        setError(result.error || 'Registrasi gagal')
        return
      }
      
      router.push('/dashboard')
      
    } catch (error) {
      console.error('Register error:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
      <div className='space-y-2'>
        <Label htmlFor='name'>Nama</Label>
        <Input
          id='name'
          type='text'
          placeholder='Nama lengkap'
          {...register('name')}
        />
        {errors.name && (
          <p className='text-sm text-red-600'>{errors.name.message}</p>
        )}
      </div>
      
      <div className='space-y-2'>
        <Label htmlFor='email'>Email</Label>
        <Input
          id='email'
          type='email'
          placeholder='contoh@email.com'
          {...register('email')}
        />
        {errors.email && (
          <p className='text-sm text-red-600'>{errors.email.message}</p>
        )}
      </div>
      
      <div className='space-y-2'>
        <Label htmlFor='password'>Password</Label>
        <Input
          id='password'
          type='password'
          placeholder=''
          {...register('password')}
        />
        {errors.password && (
          <p className='text-sm text-red-600'>{errors.password.message}</p>
        )}
      </div>
      
      <div className='space-y-2'>
        <Label htmlFor='role'>Role</Label>
        <select
          id='role'
          {...register('role')}
          className='flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm'
        >
          <option value='STUDENT'>Siswa</option>
          <option value='TEACHER'>Guru</option>
        </select>
        {errors.role && (
          <p className='text-sm text-red-600'>{errors.role.message}</p>
        )}
      </div>
      
      {error && (
        <p className='text-sm text-red-600'>{error}</p>
      )}
      
      <Button type='submit' className='w-full' disabled={isLoading}>
        {isLoading ? 'Sedang Daftar...' : 'Daftar'}
      </Button>
    </form>
  )
}
