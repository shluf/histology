'use client'

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, BookOpen } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface StudentClassCardProps {
  classData: {
    id: string
    name: string
    description?: string
    teacher: {
      name: string
    }
    _count: {
      students: number
    }
  }
}

export function StudentClassCard({ classData }: StudentClassCardProps) {
  const router = useRouter()

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle className="text-lg">{classData.name}</CardTitle>
        <CardDescription>
          Guru: {classData.teacher.name}
        </CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {/* Description */}
          {classData.description && (
            <p className="text-sm text-gray-600">
              {classData.description}
            </p>
          )}

          {/* Students Count */}
          <div className="flex items-center gap-2 text-gray-600">
            <Users className="h-4 w-4" />
            <span className="text-sm">
              {classData._count.students} siswa
            </span>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              onClick={() => router.push(`/dashboard/student/classes/${classData.id}`)}
              className="flex-1"
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Lihat Kelas
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}