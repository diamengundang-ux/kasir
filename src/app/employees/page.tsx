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
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Users, Edit, Trash2, Key, Shield, UserPlus } from 'lucide-react'

interface Employee {
  id: string
  name: string
  email: string
  role: 'ADMIN' | 'KARYAWAN'
  pin: string
  isActive: boolean
  createdAt: Date
}

export default function EmployeesPage() {
  const { isAuthenticated, user } = useAuthStore()
  const router = useRouter()

  const [employees, setEmployees] = useState<Employee[]>([])
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [deletingEmployeeId, setDeletingEmployeeId] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'KARYAWAN' as 'ADMIN' | 'KARYAWAN',
    pin: '',
    isActive: true
  })

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
      return
    }

    // Check if user is admin
    if (user?.role !== 'ADMIN') {
      router.push('/')
      return
    }

    loadEmployees()
  }, [isAuthenticated, router, user])

  // Initial mock data - this will only be used once
  const initialMockEmployees: Employee[] = [
    {
      id: '1',
      name: 'Admin Bakso',
      email: 'admin@bakso.com',
      role: 'ADMIN',
      pin: '1234',
      isActive: true,
      createdAt: new Date('2024-01-01')
    },
    {
      id: '2',
      name: 'Karyawan Kasir 1',
      email: 'kasir1@bakso.com',
      role: 'KARYAWAN',
      pin: '5678',
      isActive: true,
      createdAt: new Date('2024-01-15')
    },
    {
      id: '3',
      name: 'Karyawan Kasir 2',
      email: 'kasir2@bakso.com',
      role: 'KARYAWAN',
      pin: '9999',
      isActive: false,
      createdAt: new Date('2024-02-01')
    }
  ]

  const loadEmployees = async () => {
    // TODO: Implementasi API call
    // For now, use mock data
    console.log('Loading employees...')
    setEmployees([...initialMockEmployees])
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate PIN
    if (formData.pin.length !== 4 || !/^\d{4}$/.test(formData.pin)) {
      alert('PIN harus 4 digit angka!')
      return
    }

    try {
      // TODO: Implementasi API call untuk save/update employee
      console.log('Saving employee:', formData)
      console.log('Editing employee:', editingEmployee)
      
      // Simulasi save
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      if (editingEmployee) {
        // Update existing employee
        setEmployees(prevEmployees => 
          prevEmployees.map(employee => 
            employee.id === editingEmployee.id 
              ? { 
                  ...employee, 
                  name: formData.name,
                  email: formData.email,
                  role: formData.role,
                  pin: formData.pin,
                  isActive: formData.isActive
                }
              : employee
          )
        )
      } else {
        // Add new employee
        const newEmployee: Employee = {
          id: Date.now().toString(),
          name: formData.name,
          email: formData.email,
          role: formData.role,
          pin: formData.pin,
          isActive: formData.isActive,
          createdAt: new Date()
        }
        setEmployees(prevEmployees => [...prevEmployees, newEmployee])
      }
      
      setIsDialogOpen(false)
      resetForm()
      
      alert(editingEmployee ? 'Karyawan berhasil diperbarui!' : 'Karyawan berhasil ditambahkan!')
    } catch (error) {
      alert('Terjadi kesalahan saat menyimpan karyawan')
    }
  }

  const handleEdit = (employee: Employee) => {
    console.log('Editing employee:', employee)
    setEditingEmployee(employee)
    const formDataToUpdate = {
      name: employee.name,
      email: employee.email,
      role: employee.role,
      pin: employee.pin,
      isActive: employee.isActive
    }
    console.log('Setting form data:', formDataToUpdate)
    setFormData(formDataToUpdate)
    setIsDialogOpen(true)
  }

  const handleDelete = (id: string) => {
    setDeletingEmployeeId(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!deletingEmployeeId) return
    
    try {
      // TODO: Implementasi API call untuk delete
      console.log('Deleting employee:', deletingEmployeeId)
      
      // Update state locally untuk simulasi
      setEmployees(prevEmployees => prevEmployees.filter(employee => employee.id !== deletingEmployeeId))
      
      setIsDeleteDialogOpen(false)
      setDeletingEmployeeId(null)
      alert('Karyawan berhasil dihapus!')
    } catch (error) {
      console.error('Delete error:', error)
      alert('Terjadi kesalahan saat menghapus karyawan')
    }
  }

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      // TODO: Implementasi API call untuk toggle active
      console.log('Toggling employee:', id, 'to:', isActive)
      console.log('Current employees before toggle:', employees.map(e => ({ id: e.id, name: e.name, isActive: e.isActive })))
      
      // Update state locally untuk simulasi
      setEmployees(prevEmployees => {
        const updatedEmployees = prevEmployees.map(employee => 
          employee.id === id 
            ? { ...employee, isActive }
            : employee
        )
        console.log('Updated employees after toggle:', updatedEmployees.map(e => ({ id: e.id, name: e.name, isActive: e.isActive })))
        return updatedEmployees
      })
      
      alert(`Karyawan berhasil ${isActive ? 'diaktifkan' : 'dinonaktifkan'}!`)
    } catch (error) {
      console.error('Error toggling employee:', error)
      alert('Terjadi kesalahan saat mengubah status karyawan')
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      role: 'KARYAWAN',
      pin: '',
      isActive: true
    })
    setEditingEmployee(null)
  }

  const getRoleBadgeVariant = (role: string) => {
    return role === 'ADMIN' ? 'default' : 'secondary'
  }

  const getRoleLabel = (role: string) => {
    return role === 'ADMIN' ? 'Admin' : 'Karyawan'
  }

  if (!isAuthenticated) {
    return null
  }

  if (user?.role !== 'ADMIN') {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              Anda tidak memiliki akses untuk mengelola karyawan. Hanya admin yang dapat mengakses halaman ini.
            </AlertDescription>
          </Alert>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <RoleGuard allowedRoles={['ADMIN']}>
      <DashboardLayout>
        <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Manajemen Karyawan</h1>
            <p className="text-gray-600">Kelola akun karyawan dan PIN akses</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={resetForm}>
                <UserPlus className="h-4 w-4 mr-2" />
                Tambah Karyawan
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>
                  {editingEmployee ? 'Edit Karyawan' : 'Tambah Karyawan Baru'}
                </DialogTitle>
                <DialogDescription>
                  {editingEmployee ? 'Perbarui informasi karyawan' : 'Tambahkan karyawan baru dengan PIN 4 digit'}
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Masukkan email"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="role">Role</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value: 'ADMIN' | 'KARYAWAN') => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                      <SelectItem value="KARYAWAN">Karyawan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="pin">PIN (4 digit)</Label>
                  <Input
                    id="pin"
                    type="password"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={4}
                    value={formData.pin}
                    onChange={(e) => {
                      const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 4)
                      setFormData({ ...formData, pin: value })
                    }}
                    placeholder="••••"
                    className="text-center text-2xl tracking-widest"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Masukkan 4 digit angka untuk PIN login
                  </p>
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
                    {editingEmployee ? 'Perbarui' : 'Simpan'}
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Employee Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {employees.map((employee) => (
            <Card key={employee.id} className="relative">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center">
                      {employee.name}
                      <Badge variant={getRoleBadgeVariant(employee.role)} className="ml-2">
                        {getRoleLabel(employee.role)}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {employee.email}
                    </CardDescription>
                  </div>
                  <div className="flex space-x-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEdit(employee)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setDeletingEmployeeId(employee.id)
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
                  <span className="text-sm text-gray-500 flex items-center">
                    <Key className="h-4 w-4 mr-2" />
                    PIN
                  </span>
                  <span className="font-mono text-lg">•••••</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Status:</span>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={employee.isActive}
                      onCheckedChange={(checked) => handleToggleActive(employee.id, checked)}
                    />
                    <Badge variant={employee.isActive ? 'default' : 'secondary'}>
                      {employee.isActive ? 'Aktif' : 'Nonaktif'}
                    </Badge>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Tanggal Bergabung:</span>
                  <span className="text-sm">
                    {new Date(employee.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Security Notice */}
        <Alert>
          <Shield className="h-4 w-4" />
          <AlertDescription>
            <strong>Keamanan PIN:</strong> Pastikan untuk menggunakan PIN yang unik dan sulit ditebak. 
            Jangan menggunakan PIN yang mudah ditebak seperti 1234, 0000, atau tanggal lahir.
          </AlertDescription>
        </Alert>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
              <AlertDialogDescription>
                Apakah Anda yakin ingin menghapus karyawan "{employees.find(e => e.id === deletingEmployeeId)?.name}"?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => {
                setIsDeleteDialogOpen(false)
                setDeletingEmployeeId(null)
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