'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import { useSidebarStore } from '@/lib/store'
import { Sidebar, MobileSidebar } from '@/components/sidebar'
import { Header } from '@/components/header'

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const { isAuthenticated } = useAuthStore()
  const { isSidebarOpen, closeSidebar } = useSidebarStore()
  const pathname = usePathname()

  // Redirect ke login jika belum authenticated
  if (!isAuthenticated && pathname !== '/login') {
    // Redirect logic akan dihandle di client side
    return null
  }

  // Jika di login page, tampilkan tanpa layout
  if (pathname === '/login') {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Sidebar */}
      <MobileSidebar 
        isOpen={isSidebarOpen}
        onClose={closeSidebar}
      />

      {/* Desktop Sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-50 lg:block lg:w-64 lg:overflow-y-auto lg:bg-white lg:border-r lg:border-gray-200">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="lg:pl-64">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}