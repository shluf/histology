'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginInput } from '@/lib/validators'
import { useAuthStore } from '@/store/authStore'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function LoginForm() {
  const [error, setError] = useState('')
  const router = useRouter()
  const { login, isLoading } = useAuthStore()
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  })
  
  const onSubmit = async (data: LoginInput) => {
    try {
      setError('')
      
      const result = await login(data.email, data.password)
      
      if (!result.success) {
        setError(result.error || 'Login gagal')
        return
      }
      
      // Redirect based on user role - this will be handled by middleware
      router.push('/dashboard')
      
    } catch (error) {
      console.error('Login error:', error)
      setError('Terjadi kesalahan. Silakan coba lagi.')
    }
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4'>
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
      
      {error && (
        <p className='text-sm text-red-600'>{error}</p>
      )}
      
      <Button type='submit' className='w-full' disabled={isLoading}>
        {isLoading ? 'Sedang Login...' : 'Login'}
      </Button>
    </form>
  )
}
