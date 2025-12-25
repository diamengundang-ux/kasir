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
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Calendar } from '@/components/ui/calendar'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { CalendarIcon, Edit, Trash2, Tag, TrendingUp, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { id } from 'date-fns/locale'

interface Promo {
  id: string
  name: string
  description: string
  type: 'PERCENTAGE' | 'NOMINAL' | 'BUY1GET1'
  value: number
  minPurchase?: number
  maxDiscount?: number
  isActive: boolean
  startDate: Date
  endDate: Date
}

export default function PromoPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  const [promos, setPromos] = useState<Promo[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingPromo, setEditingPromo] = useState<Promo | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingPromoId, setDeletingPromoId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'PERCENTAGE' as 'PERCENTAGE' | 'NOMINAL' | 'BUY1GET1',
    value: '',
    minPurchase: '',
    maxDiscount: '',
    isActive: true,
    startDate: new Date(),
    endDate: new Date()
  })

  // Initial mock data - this will only be used once
  const initialMockPromos: Promo[] = [
    {
      id: '1',
      name: 'Diskon 10%',
      description: 'Diskon 10% untuk pembelian di atas Rp 50.000',
      type: 'PERCENTAGE',
      value: 10,
      minPurchase: 50000,
      maxDiscount: 10000,
      isActive: true,
      startDate: new Date(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      name: 'Diskon Rp 5.000',
      description: 'Potongan langsung Rp 5.000 untuk minimal pembelian Rp 25.000',
      type: 'NOMINAL',
      value: 5000,
      minPurchase: 25000,
      maxDiscount: 5000,
      isActive: false,
      startDate: new Date(),
      endDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      name: 'Beli 1 Gratis 1',
      description: 'Dapatkan 1 produk gratis untuk setiap pembelian 1 produk yang sama',
      type: 'BUY1GET1',
      value: 0,
      minPurchase: 1,
      maxDiscount: 15000,
      isActive: true,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
  ]

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    loadPromos()
  }, [isAuthenticated, router])

  const loadPromos = async () => {
    // TODO: Implementasi API call
    // For now, use mock data
    console.log('Loading promos...')
    setPromos([...initialMockPromos])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // TODO: Implementasi API call untuk save/update promo
      console.log('Saving promo:', formData)
      console.log('Editing promo:', editingPromo)
      
      // Simulasi save
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (editingPromo) {
        // Update existing promo
        setPromos(prevPromos => 
          prevPromos.map(promo => 
            promo.id === editingPromo.id 
              ? { 
                  ...promo, 
                  name: formData.name,
                  description: formData.description,
                  type: formData.type,
                  value: Number(formData.value),
                  minPurchase: Number(formData.minPurchase) || undefined,
                  maxDiscount: Number(formData.maxDiscount) || undefined,
                  isActive: formData.isActive,
                  startDate: formData.startDate,
                  endDate: formData.endDate
                }
              : promo
          )
        )
      } else {
        // Add new promo
        const newPromo: Promo = {
          id: Date.now().toString(),
          name: formData.name,
          description: formData.description,
          type: formData.type,
          value: Number(formData.value),
          minPurchase: Number(formData.minPurchase) || undefined,
          maxDiscount: Number(formData.maxDiscount) || undefined,
          isActive: formData.isActive,
          startDate: formData.startDate,
          endDate: formData.endDate
        }
        setPromos(prevPromos => [...prevPromos, newPromo])
      }
      
      setIsDialogOpen(false)
      resetForm()
      
      alert(editingPromo ? 'Promo berhasil diperbarui!' : 'Promo berhasil ditambahkan!')
    } catch (error) {
      alert('Terjadi kesalahan saat menyimpan promo')
    }
  }

  const handleEdit = (promo: Promo) => {
    console.log('Editing promo:', promo)
    setEditingPromo(promo)
    const formDataToUpdate = {
      name: promo.name,
      description: promo.description,
      type: promo.type,
      value: promo.value.toString(),
      minPurchase: promo.minPurchase?.toString() || '',
      maxDiscount: promo.maxDiscount?.toString() || '',
      isActive: promo.isActive,
      startDate: promo.startDate,
      endDate: promo.endDate
    }
    console.log('Setting form data:', formDataToUpdate)
    setFormData(formDataToUpdate)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setDeletingPromoId(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!deletingPromoId) return
    
    try {
      // TODO: Implementasi API call untuk delete
      console.log('Deleting promo:', deletingPromoId)
      
      // Update state locally untuk simulasi
      setPromos(prevPromos => prevPromos.filter(promo => promo.id !== deletingPromoId))
      
      // Check if any items remain in this category
      const remainingItems = promos.filter(promo => promo.id !== deletingPromoId)
      if (remainingItems.length === 0) {
        // Remove category if no items left
        setCategories(prevCategories => {
          const remainingCategories = prevCategories.filter(cat => cat.id !== '2') // Minuman category
          return remainingCategories
        })
      }
      
      setIsDeleteDialogOpen(false)
      setDeletingPromoId(null)
      alert('Promo berhasil dihapus!')
    } catch (error) {
      console.error('Delete error:', error)
      alert('Terjadi kesalahan saat menghapus promo')
    }
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      // TODO: Implementasi API call untuk toggle active
      console.log('Toggling promo:', id, 'to:', isActive)
      console.log('Current promos before toggle:', promos.map(p => ({ id: p.id, name: p.name, isActive: p.isActive })))
      
      // Update state locally untuk simulasi
      setPromos(prevPromos => {
        const updatedPromos = prevPromos.map(promo => 
          promo.id === id 
            ? { ...promo, isActive }
            : promo
        )
        console.log('Updated promos after toggle:', updatedPromos.map(p => ({ id: p.id, name: p.name, isActive: p.isActive })))
        return updatedPromos
      })
      
      alert(`Promo berhasil ${isActive ? 'diaktifkan' : 'dinonaktifkan'}!`)
    } catch (error) {
      console.error('Error toggling promo:', error)
      alert('Terjadi kesalahan saat mengubah status promo')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      type: 'PERCENTAGE',
      value: '',
      minPurchase: '',
      maxDiscount: '',
      isActive: true,
      startDate: new Date(),
      endDate: new Date()
    })
    setEditingPromo(null)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getPromoTypeLabel = (type: string) => {
    switch (type) {
      case 'PERCENTAGE':
        return 'Persentase'
      case 'NOMINAL':
        return 'Nominal'
      case 'BUY1GET1':
        return 'Buy 1 Get 1'
      default:
        return type
    }
  }

  const getPromoTypeColor = (type: string) => {
    switch (type) {
      case 'PERCENTAGE':
        return 'bg-blue-100 text-blue-800'
      case 'NOMINAL':
        return 'bg-green-100 text-green-800'
      case 'BUY1GET1':
        return 'bg-purple-100 text-purple-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isPromoExpired = (endDate: Date) => {
    return new Date() > endDate
  }

  const isPromoActive = (startDate: Date, endDate: Date, isActive: boolean) => {
    const now = new Date()
    return isActive && now >= startDate && now <= endDate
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
            <h1 className="text-2xl font-bold text-gray-900">Promo & Diskon</h1>
            <p className="text-gray-600">Kelola promo dan diskon untuk menarik pelanggan</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Tag className="h-4 w-4 mr-2" />
                Tambah Promo
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>
                  {editingPromo ? 'Edit Promo' : 'Tambah Promo Baru'}
                </DialogTitle>
                <DialogDescription>
                  {editingPromo ? 'Perbarui informasi promo' : 'Tambahkan promo baru untuk menarik pelanggan'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Promo</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama promo"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="description">Deskripsi</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Masukkan deskripsi promo"
                  />
                </div>
                
                <div>
                  <Label htmlFor="type">Tipe Promo</Label>
                  <Select
                    value={formData.type}
                    onValueChange={(value: 'PERCENTAGE' | 'NOMINAL' | 'BUY1GET1') => setFormData({ ...formData, type: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih tipe promo" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PERCENTAGE">Persentase (%)</SelectItem>
                      <SelectItem value="NOMINAL">Nominal (Rp)</SelectItem>
                      <SelectItem value="BUY1GET1">Buy 1 Get 1</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="value">
                    {formData.type === 'PERCENTAGE' ? 'Persentase Diskon (%)' : 
                     formData.type === 'NOMINAL' ? 'Nominal Diskon (Rp)' : 'Nilai'}
                  </Label>
                  <Input
                    id="value"
                    type="number"
                    value={formData.value}
                    onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                    placeholder={formData.type === 'PERCENTAGE' ? '0' : '0'}
                    required
                  />
                </div>
                
                {formData.type !== 'BUY1GET1' && (
                  <div>
                    <Label htmlFor="minPurchase">Minimum Pembelian (Rp)</Label>
                    <Input
                      id="minPurchase"
                      type="number"
                      value={formData.minPurchase}
                      onChange={(e) => setFormData({ ...formData, minPurchase: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                )}
                
                {formData.type === 'PERCENTAGE' && (
                  <div>
                    <Label htmlFor="maxDiscount">Maksimal Diskon (Rp)</Label>
                    <Input
                      id="maxDiscount"
                      type="number"
                      value={formData.maxDiscount}
                      onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                      placeholder="0"
                    />
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Tanggal Mulai</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(formData.startDate, 'PPP', { locale: id })}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.startDate}
                          onSelect={(date) => date && setFormData({ ...formData, startDate: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  
                  <div>
                    <Label>Tanggal Selesai</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left font-normal"
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {format(formData.endDate, 'PPP', { locale: id })}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0">
                        <Calendar
                          mode="single"
                          selected={formData.endDate}
                          onSelect={(date) => date && setFormData({ ...formData, endDate: date })}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch
                    id="isActive"
                    checked={formData.isActive}
                    onCheckedChange={(checked) => {
                      console.log('Switch changed to:', checked)
                      setFormData({ ...formData, isActive: checked })
                    }}
                  />
                  <Label htmlFor="isActive">Aktif</Label>
                </div>
                
                <div className="flex justify-end space-x-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                  >
                    Batal
                  </Button>
                  <Button type="submit">
                    {editingPromo ? 'Perbarui' : 'Simpan'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Promo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promos.map((promo) => {
            const active = isPromoActive(promo.startDate, promo.endDate, promo.isActive)
            const expired = isPromoExpired(promo.endDate)
            
            return (
              <Card key={promo.id} className={`relative ${expired ? 'opacity-60' : ''}`}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{promo.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {promo.description}
                      </CardDescription>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(promo)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setDeletingPromoId(promo.id)
                          setIsDeleteDialogOpen(true)
                        }}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Tipe:</span>
                    <Badge className={getPromoTypeColor(promo.type)}>
                      {getPromoTypeLabel(promo.type)}
                    </Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Nilai:</span>
                    <span className="font-bold">
                      {promo.type === 'PERCENTAGE' ? `${promo.value}%` :
                       promo.type === 'NOMINAL' ? formatCurrency(promo.value) :
                       'Buy 1 Get 1'}
                    </span>
                  </div>
                  
                  {promo.minPurchase && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Min. Pembelian:</span>
                      <span className="text-sm">{formatCurrency(promo.minPurchase)}</span>
                    </div>
                  )}
                  
                  {promo.maxDiscount && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">Maks. Diskon:</span>
                      <span className="text-sm">{formatCurrency(promo.maxDiscount)}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Periode:</span>
                    <div className="text-right">
                      <div className="text-xs flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {format(promo.startDate, 'dd MMM yyyy')}
                      </div>
                      <div className="text-xs text-gray-500">
                        s/d {format(promo.endDate, 'dd MMM yyyy')}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Status:</span>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={promo.isActive}
                        onCheckedChange={(checked) => handleToggleActive(promo.id, checked)}
                      />
                      <Badge variant={active ? 'default' : expired ? 'destructive' : 'secondary'}>
                        {active ? 'Aktif' : expired ? 'Kadaluarsa' : 'Nonaktif'}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
              <AlertDialogDescription>
                Apakah Anda yakin ingin menghapus promo "{promos.find(p => p.id === deletingPromoId)?.name}"?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => {
                setIsDeleteDialogOpen(false)
                setDeletingPromoId(null)
              }}>
                Batal
              </AlertDialogCancel>
              <AlertDialogAction onClick={confirmDelete}>
                Hapus
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        </div>
      </DashboardLayout>
    </RoleGuard>
  )
}