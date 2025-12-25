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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Package, 
  AlertTriangle,
  TrendingUp,
  TrendingDown
} from 'lucide-react'

interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  categoryId: string
  categoryName: string
  stock: number
  minStock: number
  isAvailable: boolean
}

export default function MenuPage() {
  const { isAuthenticated } = useAuthStore()
  const router = useRouter()

  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [categories, setCategories] = useState<any[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    categoryId: '',
    stock: '',
    minStock: '',
    isAvailable: true
  })

  useEffect(() => {
    console.log('useEffect - formData.isAvailable changed to:', formData.isAvailable)
  }, [formData.isAvailable])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Load menu items and categories
    loadMenuItems()
    loadCategories()
  }, [isAuthenticated, router])

  const loadMenuItems = async () => {
    // TODO: Implementasi API call
    const mockItems: MenuItem[] = [
      {
        id: '1',
        name: 'Bakso Urat',
        description: 'Bakso dengan daging urat yang kenyal',
        price: 15000,
        categoryId: '1',
        categoryName: 'Bakso',
        stock: 50,
        minStock: 10,
        isAvailable: true
      },
      {
        id: '2',
        name: 'Bakso Halus',
        description: 'Bakso dengan tekstur halus dan lembut',
        price: 13000,
        categoryId: '1',
        categoryName: 'Bakso',
        stock: 50,
        minStock: 10,
        isAvailable: true
      },
      {
        id: '3',
        name: 'Bakso Telor',
        description: 'Bakso dengan telur puyuh di dalamnya',
        price: 18000,
        categoryId: '1',
        categoryName: 'Bakso',
        stock: 30,
        minStock: 8,
        isAvailable: true
      },
      {
        id: '4',
        name: 'Es Teh Manis',
        description: 'Teh manis dingin',
        price: 5000,
        categoryId: '2',
        categoryName: 'Minuman',
        stock: 100,
        minStock: 20,
        isAvailable: true
      },
      {
        id: '5',
        name: 'Es Jeruk',
        description: 'Jeruk segar dingin',
        price: 7000,
        categoryId: '2',
        categoryName: 'Minuman',
        stock: 5,
        minStock: 10,
        isAvailable: false  // Test item yang tidak tersedia
      }
    ]
    setMenuItems(mockItems)
    console.log('Menu items loaded:', mockItems)
  }

  const loadCategories = async () => {
    // TODO: Implementasi API call
    const mockCategories = [
      { id: '1', name: 'Bakso' },
      { id: '2', name: 'Minuman' },
      { id: '3', name: 'Lainnya' }
    ]
    setCategories(mockCategories)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    console.log('Form submit started with formData:', formData)
    
    try {
      // TODO: Implementasi API call untuk save/update menu item
      console.log('Saving menu item:', formData)
      
      // Simulasi save
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      console.log('Save completed, updating local state')
      
      // Update state locally untuk simulasi
      if (editingItem) {
        // Update existing item
        setMenuItems(prevItems => 
          prevItems.map(item => 
            item.id === editingItem.id 
              ? { 
                  ...item, 
                  ...formData,
                  price: parseFloat(formData.price),
                  stock: parseInt(formData.stock),
                  minStock: parseInt(formData.minStock),
                  isAvailable: formData.isAvailable
                }
              : item
          )
        )
      } else {
        // Add new item
        const newItem = {
          id: `temp-${Date.now()}`,
          name: formData.name,
          description: formData.description,
          price: parseFloat(formData.price),
          categoryId: formData.categoryId,
          categoryName: categories.find(cat => cat.id === formData.categoryId)?.name || 'Unknown',
          stock: parseInt(formData.stock),
          minStock: parseInt(formData.minStock),
          isAvailable: formData.isAvailable
        }
        
        setMenuItems(prevItems => [...prevItems, newItem])
        
        // Add new category if needed
        if (!categories.find(cat => cat.id === formData.categoryId)) {
          const newCategory = {
            id: formData.categoryId,
            name: `Category ${formData.categoryId}`
          }
          setCategories(prevCategories => [...prevCategories, newCategory])
        }
      }
      
      console.log('Save completed, closing dialog')
      setIsDialogOpen(false)
      resetForm()
      
      alert(editingItem ? 'Menu berhasil diperbarui!' : 'Menu berhasil ditambahkan!')
    } catch (error) {
      console.error('Save error:', error)
      alert('Terjadi kesalahan saat menyimpan menu')
    }
  }

  const handleEdit = (item: MenuItem) => {
    console.log('Editing item:', item)
    console.log('Item isAvailable:', item.isAvailable, 'Type:', typeof item.isAvailable)
    
    setEditingItem(item)
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      categoryId: item.categoryId,
      stock: item.stock.toString(),
      minStock: item.minStock.toString(),
      isAvailable: item.isAvailable
    })
    setIsDialogOpen(true)
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
      return
    }

    try {
      // TODO: Implementasi API call untuk delete
      console.log('Deleting menu item:', id)
      
      // Update state locally untuk simulasi
      setMenuItems(prevItems => prevItems.filter(item => item.id !== id))
      setCategories(prevCategories => {
        // Check if any items remain in this category
        const remainingItems = menuItems.filter(item => item.categoryId === '2') // Minuman category
        if (remainingItems.length === 0) {
          // Remove category if no items left
          return prevCategories.filter(cat => cat.id !== '2')
        }
        return prevCategories
      })
      
      alert('Menu berhasil dihapus!')
    } catch (error) {
      console.error('Delete error:', error)
      alert('Terjadi kesalahan saat menghapus menu')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      categoryId: '',
      stock: '',
      minStock: '',
      isAvailable: true
    })
    setEditingItem(null)
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const getStockStatus = (item: MenuItem) => {
    if (item.stock === 0) return { status: 'out', color: 'destructive', icon: AlertTriangle }
    if (item.stock <= item.minStock) return { status: 'low', color: 'warning', icon: TrendingDown }
    return { status: 'good', color: 'default', icon: TrendingUp }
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
            <h1 className="text-2xl font-bold text-gray-900">Menu & Stok</h1>
            <p className="text-gray-600">Kelola menu dan pantau stok barang</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <Plus className="h-4 w-4 mr-2" />
                Tambah Menu
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  {editingItem ? 'Edit Menu' : 'Tambah Menu Baru'}
                </DialogTitle>
                <DialogDescription>
                  {editingItem ? 'Perbarui informasi menu' : 'Tambahkan menu baru ke daftar menu'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Menu</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama menu"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="description">Deskripsi</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Masukkan deskripsi menu"
                  />
                </div>
                
                <div>
                  <Label htmlFor="price">Harga</Label>
                  <Input
                    id="price"
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="Masukkan harga"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="category">Kategori</Label>
                  <Select
                    value={formData.categoryId}
                    onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="stock">Stok</Label>
                    <Input
                      id="stock"
                      type="number"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      placeholder="0"
                      required
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="minStock">Stok Minimum</Label>
                    <Input
                      id="minStock"
                      type="number"
                      value={formData.minStock}
                      onChange={(e) => setFormData({ ...formData, minStock: e.target.value })}
                      placeholder="0"
                      required
                    />
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Switch
                    id="isAvailable"
                    checked={formData.isAvailable}
                    onCheckedChange={(checked) => {
                      console.log('Switch changed to:', checked)
                      setFormData({ ...formData, isAvailable: checked })
                    }}
                  />
                  <Label htmlFor="isAvailable">Tersedia</Label>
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
                    {editingItem ? 'Perbarui' : 'Simpan'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stock Alerts */}
        {menuItems.some(item => item.stock <= item.minStock) && (
          <Alert>
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              Beberapa menu memiliki stok rendah. Segera lakukan penambahan stok untuk menghindari kehabisan.
            </AlertDescription>
          </Alert>
        )}

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item) => {
            const stockStatus = getStockStatus(item)
            const StatusIcon = stockStatus.icon
            
            return (
              <Card key={item.id} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <CardDescription className="mt-1">
                        {item.description}
                      </CardDescription>
                    </div>
                    <div className="flex space-x-1">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(item)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(item.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Kategori:</span>
                    <Badge variant="outline">{item.categoryName}</Badge>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Harga:</span>
                    <span className="font-bold text-lg">{formatCurrency(item.price)}</span>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Status:</span>
                    <div className="flex items-center space-x-2">
                      <Badge variant={item.isAvailable ? 'default' : 'secondary'}>
                        {item.isAvailable ? 'Tersedia' : 'Tidak Tersedia'}
                      </Badge>
                      {!item.isAvailable && (
                        <span className="text-xs text-gray-500">Menu dinonaktifkan</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Stok:</span>
                    <div className="flex items-center space-x-2">
                      <StatusIcon className="h-4 w-4" />
                      <Badge variant={stockStatus.color as any}>
                        {item.stock} {item.stock <= item.minStock && '(Rendah)'}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">Minimum Stok:</span>
                    <span className="text-sm">{item.minStock}</span>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
      </DashboardLayout>
    </RoleGuard>
  )
}