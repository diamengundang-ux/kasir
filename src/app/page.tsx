'use client'

import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import DashboardLayout from '@/components/dashboard-layout'
import { RoleGuard } from '@/components/role-guard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { TrendingUp, Users, ShoppingCart, Package } from 'lucide-react'

export default function Dashboard() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Selamat datang di aplikasi kasir Bakso Cak Roso</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Penjualan Hari Ini</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Rp 1.250.000</div>
                <p className="text-xs text-muted-foreground">
                  +20.1% dari kemarin
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Transaksi</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45</div>
                <p className="text-xs text-muted-foreground">
                  +12 dari kemarin
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Menu Terlaris</CardTitle>
                <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Bakso Urat</div>
                <p className="text-xs text-muted-foreground">
                  28 terjual hari ini
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pelanggan</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">38</div>
                <p className="text-xs text-muted-foreground">
                  +5 dari kemarin
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Recent Sales & Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Sales */}
            <Card>
              <CardHeader>
                <CardTitle>Penjualan Terakhir</CardTitle>
                <CardDescription>5 transaksi terakhir hari ini</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { invoice: '#INV001', customer: 'Budi Santoso', amount: 'Rp 35.000', time: '10:30' },
                    { invoice: '#INV002', customer: 'Siti Nurhaliza', amount: 'Rp 28.000', time: '10:15' },
                    { invoice: '#INV003', customer: 'Ahmad Fauzi', amount: 'Rp 42.000', time: '09:45' },
                    { invoice: '#INV004', customer: 'Dewi Lestari', amount: 'Rp 31.000', time: '09:30' },
                    { invoice: '#INV005', customer: 'Rudi Hermawan', amount: 'Rp 25.000', time: '09:15' },
                  ].map((sale, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">{sale.invoice}</p>
                        <p className="text-sm text-gray-500">{sale.customer}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium">{sale.amount}</p>
                        <p className="text-sm text-gray-500">{sale.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Aksi Cepat</CardTitle>
                <CardDescription>Akses cepat fitur yang sering digunakan</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <button className="p-4 bg-red-50 hover:bg-red-100 rounded-lg text-center transition-colors">
                    <ShoppingCart className="h-6 w-6 mx-auto mb-2 text-red-600" />
                    <p className="text-sm font-medium text-red-900">Transaksi Baru</p>
                  </button>
                  <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-center transition-colors">
                    <Package className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                    <p className="text-sm font-medium text-blue-900">Kelola Stok</p>
                  </button>
                  <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-center transition-colors">
                    <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-600" />
                    <p className="text-sm font-medium text-green-900">Laporan</p>
                  </button>
                  <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-center transition-colors">
                    <Users className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                    <p className="text-sm font-medium text-purple-900">Kelola Karyawan</p>
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </DashboardLayout>
    </RoleGuard>
  )
}