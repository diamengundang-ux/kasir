'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store'

interface RoleGuardProps {
  children: React.ReactNode
  allowedRoles?: string[]
  redirectTo?: string
}

export function RoleGuard({ 
  children, 
  allowedRoles = ['ADMIN'], 
  redirectTo = '/sales' 
}: RoleGuardProps) {
  const { user } = useAuthStore()
  const router = useRouter()

  React.useEffect(() => {
    if (user && !allowedRoles.includes(user.role)) {
      router.push(redirectTo)
    }
  }, [user, router, allowedRoles, redirectTo])

  // If user is not logged in, don't render children
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memeriksa izin akses...</p>
        </div>
      </div>
    )
  }

  // If user doesn't have required role, don't render children
  if (!allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Mengalihkan...</p>
        </div>
      </div>
    )
  }

  return <>{children}</>
}