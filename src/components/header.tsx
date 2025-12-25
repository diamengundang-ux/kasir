'use client'

import React from 'react'
import { useSidebarStore } from '@/lib/store'
import { Menu, Bell } from 'lucide-react'

interface HeaderProps {
  title?: string
}

export function Header({ title = 'Dashboard' }: HeaderProps) {
  const { openSidebar } = useSidebarStore()

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 lg:px-8">
      {/* Mobile menu button */}
      <button
        onClick={openSidebar}
        className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 lg:hidden"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Page title */}
      <h1 className="text-lg font-semibold text-gray-900 lg:hidden">
        {title}
      </h1>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        {/* Notifications */}
        <button className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
          <Bell className="h-5 w-5" />
        </button>

        {/* User avatar */}
        <div className="h-8 w-8 rounded-full bg-red-100 flex items-center justify-center">
          <span className="text-sm font-medium text-red-700">A</span>
        </div>
      </div>
    </header>
  )
}