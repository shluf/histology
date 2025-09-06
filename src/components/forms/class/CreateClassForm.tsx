'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { createClassSchema, type CreateClassInput } from '@/lib/validators'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface CreateClassFormProps {
  onSubmit: (data: CreateClassInput) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
  initialData?: CreateClassInput
}

export function CreateClassForm({ 
  onSubmit, 
  onCancel, 
  isLoading = false,
  initialData 
}: CreateClassFormProps) {
  const [error, setError] = useState('')
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateClassInput>({
    resolver: zodResolver(createClassSchema),
    defaultValues: initialData,
  })
  
  const handleFormSubmit = async (data: CreateClassInput) => {
    try {
      setError('')
      await onSubmit(data)
    } catch (err: any) {
      setError(err.message)
    }
  }
  
  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nama Kelas</Label>
        <Input
          id="name"
          type="text"
          placeholder="Histologi Dasar"
          {...register('name')}
        />
        {errors.name && (
          <p className="text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="description">Deskripsi (Opsional)</Label>
        <textarea
          id="description"
          rows={3}
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          placeholder="Deskripsi kelas..."
          {...register('description')}
        />
        {errors.description && (
          <p className="text-sm text-red-600">{errors.description.message}</p>
        )}
      </div>
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      
      <div className="flex gap-2 justify-end">
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          disabled={isLoading}
        >
          Batal
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Menyimpan...' : (initialData ? 'Update' : 'Buat Kelas')}
        </Button>
      </div>
    </form>
  )
}