'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const joinClassSchema = z.object({
    code: z.string().length(6, 'Kode kelas harus 6 karakter'),
})

type JoinClassInput = z.infer<typeof joinClassSchema>

interface JoinClassFormProps {
    onSubmit: (code: string) => Promise<void>
    onCancel: () => void
    isLoading?: boolean
}

export function JoinClassForm({ onSubmit, onCancel, isLoading = false }: JoinClassFormProps) {
    const [error, setError] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<JoinClassInput>({
        resolver: zodResolver(joinClassSchema),
    })

    const handleFormSubmit = async (data: JoinClassInput) => {
        try {
            setError('')
            await onSubmit(data.code.toUpperCase())
        } catch (err: any) {
            setError(err.message)
        }
    }

    return (
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="code">Kode Kelas</Label>
                <Input
                    id="code"
                    type="text"
                    placeholder="ABC123"
                    maxLength={6}
                    className="uppercase"
                    {...register('code')}
                />
                {errors.code && (
                    <p className="text-sm text-red-600">{errors.code.message}</p>
                )}
                <p className="text-xs text-gray-500">
                    Masukkan kode kelas 6 karakter yang diberikan guru
                </p>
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
                    {isLoading ? 'Bergabung...' : 'Bergabung'}
                </Button>
            </div>
        </form>
    )
}