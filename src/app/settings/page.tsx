'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import DashboardLayout from '@/components/dashboard-layout'
import { RoleGuard } from '@/components/role-guard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Switch } from '@/components/ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Settings, Store, Phone, Mail, Save, Download, Upload } from 'lucide-react'

interface SettingsData {
  restaurantName: string
  restaurantAddress: string
  restaurantPhone: string
  restaurantEmail: string
  taxRate: number
  currency: string
  receiptFooter: string
  autoPrintReceipt: boolean
  lowStockAlert: boolean
  backupData: boolean
}

export default function SettingsPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  const [settings, setSettings] = useState<SettingsData>({
    restaurantName: 'Bakso Cak Roso',
    restaurantAddress: 'Jl. Contoh No. 123, Jakarta',
    restaurantPhone: '+62 812-3456-7890',
    restaurantEmail: 'info@bakso.com',
    taxRate: 10,
    currency: 'IDR',
    receiptFooter: 'Terima kasih atas kunjungan Anda',
    autoPrintReceipt: true,
    lowStockAlert: true,
    backupData: false
  })

  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    loadSettings()
  }, [isAuthenticated, router])

  const loadSettings = async () => {
    // TODO: Implementasi API call
    const mockSettings: SettingsData = {
      restaurantName: 'Bakso Cak Roso',
      restaurantAddress: 'Jl. Contoh No. 123, Jakarta',
      restaurantPhone: '+62 812-3456-7890',
      restaurantEmail: 'info@bakso.com',
      taxRate: 10,
      currency: 'IDR',
      receiptFooter: 'Terima kasih atas kunjungan Anda\nBarang yang sudah dibeli tidak dapat dikembalikan',
      autoPrintReceipt: true,
      lowStockAlert: true,
      backupData: false
    }
    setSettings(mockSettings)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')

    try {
      // TODO: Implementasi API call untuk save settings
      console.log('Saving settings:', settings)
      
      // Simulasi save
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setMessage('Pengaturan berhasil disimpan!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Terjadi kesalahan saat menyimpan pengaturan')
      setTimeout(() => setMessage(''), 3000)
    } finally {
      setIsLoading(false)
    }
  }

  const handleInputChange = (field: keyof SettingsData, value: string | number | boolean) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleExportData = async () => {
    try {
      // TODO: Implementasi export data
      console.log('Exporting data...')
      
      // Simulasi export
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setMessage('Data berhasil diekspor!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Terjadi kesalahan saat mengekspor data')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const handleImportData = async () => {
    try {
      // TODO: Implementasi import data
      console.log('Importing data...')
      
      // Simulasi import
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      setMessage('Data berhasil diimpor!')
      setTimeout(() => setMessage(''), 3000)
    } catch (error) {
      setMessage('Terjadi kesalahan saat mengimpor data')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  if (!isAuthenticated) {
    return null
  }

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Pengaturan</h1>
            <p className="text-gray-600">Kelola pengaturan aplikasi kasir</p>
          </div>
          <div className="flex space-x-2">
            <Button variant="outline" onClick={handleExportData}>
              <Download className="h-4 w-4 mr-2" />
              Export Data
            </Button>
            <Button variant="outline" onClick={handleImportData}>
              <Upload className="h-4 w-4 mr-2" />
              Import Data
            </Button>
          </div>
        </div>

        {message && (
          <Alert>
            <AlertDescription>{message}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Restaurant Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Store className="h-5 w-5 mr-2" />
                Informasi Restoran
              </CardTitle>
              <CardDescription>
                Kelola informasi dasar restoran Anda
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="restaurantName">Nama Restoran</Label>
                  <Input
                    id="restaurantName"
                    value={settings.restaurantName}
                    onChange={(e) => handleInputChange('restaurantName', e.target.value)}
                    placeholder="Masukkan nama restoran"
                  />
                </div>
                
                <div>
                  <Label htmlFor="restaurantPhone">Nomor Telepon</Label>
                  <Input
                    id="restaurantPhone"
                    value={settings.restaurantPhone}
                    onChange={(e) => handleInputChange('restaurantPhone', e.target.value)}
                    placeholder="Masukkan nomor telepon"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="restaurantAddress">Alamat</Label>
                  <Input
                    id="restaurantAddress"
                    value={settings.restaurantAddress}
                    onChange={(e) => handleInputChange('restaurantAddress', e.target.value)}
                    placeholder="Masukkan alamat restoran"
                  />
                </div>
                
                <div>
                  <Label htmlFor="restaurantEmail">Email</Label>
                  <Input
                    id="restaurantEmail"
                    type="email"
                    value={settings.restaurantEmail}
                    onChange={(e) => handleInputChange('restaurantEmail', e.target.value)}
                    placeholder="Masukkan email restoran"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Receipt Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan Struk</CardTitle>
              <CardDescription>
                Atur tampilan dan perilaku cetak struk
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="receiptFooter">Footer Struk</Label>
                <Textarea
                  id="receiptFooter"
                  value={settings.receiptFooter}
                  onChange={(e) => handleInputChange('receiptFooter', e.target.value)}
                  placeholder="Masukkan footer struk"
                  rows={3}
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="autoPrintReceipt"
                  checked={settings.autoPrintReceipt}
                  onCheckedChange={(checked) => handleInputChange('autoPrintReceipt', checked)}
                />
                <Label htmlFor="autoPrintReceipt">Cetak struk otomatis setelah pembayaran</Label>
              </div>
            </CardContent>
          </Card>

          {/* Tax & Currency */}
          <Card>
            <CardHeader>
              <CardTitle>Pajak & Mata Uang</CardTitle>
              <CardDescription>
                Atur pajak dan mata uang yang digunakan
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="taxRate">Pajak (%)</Label>
                  <Input
                    id="taxRate"
                    type="number"
                    value={settings.taxRate}
                    onChange={(e) => handleInputChange('taxRate', Number(e.target.value))}
                    placeholder="10"
                    min="0"
                    max="100"
                  />
                </div>
                
                <div>
                  <Label htmlFor="currency">Mata Uang</Label>
                  <Select
                    value={settings.currency}
                    onValueChange={(value) => handleInputChange('currency', value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih mata uang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IDR">Indonesian Rupiah (IDR)</SelectItem>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle>Notifikasi</CardTitle>
              <CardDescription>
                Atur notifikasi sistem
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="lowStockAlert"
                  checked={settings.lowStockAlert}
                  onCheckedChange={(checked) => handleInputChange('lowStockAlert', checked)}
                />
                <Label htmlFor="lowStockAlert">Notifikasi stok rendah</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch
                  id="backupData"
                  checked={settings.backupData}
                  onCheckedChange={(checked) => handleInputChange('backupData', checked)}
                />
                <Label htmlFor="backupData">Backup data otomatis</Label>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Menyimpan...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4 mr-2" />
                  Simpan Pengaturan
                </>
              )}
            </Button>
          </div>
        </form>
        </div>
      </DashboardLayout>
    </RoleGuard>
  )
}