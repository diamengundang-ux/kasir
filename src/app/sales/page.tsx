'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuthStore } from '@/lib/store'
import DashboardLayout from '@/components/dashboard-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { 
  Plus, 
  Minus, 
  Trash2, 
  CreditCard, 
  DollarSign,
  Percent,
  Calculator,
  Receipt,
  Printer,
  X,
  Check
} from 'lucide-react'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  totalPrice: number
}

export default function SalesPage() {
  const { isAuthenticated, user } = useAuthStore()
  const router = useRouter()

  const [cart, setCart] = useState<CartItem[]>([])
  const [paymentMethod, setPaymentMethod] = useState('')
  const [discount, setDiscount] = useState(0)
  const [tax, setTax] = useState(10)
  const [customerName, setCustomerName] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showReceiptModal, setShowReceiptModal] = useState(false)
  const [lastTransaction, setLastTransaction] = useState<any>(null)

  // Mock menu data
  const [menuItems] = useState([
    { id: '1', name: 'Bakso Urat', price: 15000, category: 'Bakso', stock: 50 },
    { id: '2', name: 'Bakso Halus', price: 13000, category: 'Bakso', stock: 50 },
    { id: '3', name: 'Bakso Telor', price: 18000, category: 'Bakso', stock: 30 },
    { id: '4', name: 'Bakso Komplit', price: 20000, category: 'Bakso', stock: 25 },
    { id: '5', name: 'Mie Ayam', price: 17000, category: 'Lainnya', stock: 20 },
    { id: '6', name: 'Es Teh Manis', price: 5000, category: 'Minuman', stock: 100 },
    { id: '7', name: 'Es Jeruk', price: 7000, category: 'Minuman', stock: 50 },
    { id: '8', name: 'Teh Hangat', price: 3000, category: 'Minuman', stock: 100 },
  ])

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, router])

  if (!isAuthenticated) {
    return null
  }

  const addToCart = (item: any) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1, totalPrice: (cartItem.quantity + 1) * cartItem.price }
            : cartItem
        )
      } else {
        return [...prevCart, { ...item, quantity: 1, totalPrice: item.price }]
      }
    })
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id)
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === id
          ? { ...item, quantity, totalPrice: quantity * item.price }
          : item
      )
    )
  }

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id))
  }

  const clearCart = () => {
    setCart([])
    setCustomerName('')
    setPaymentMethod('')
    setDiscount(0)
  }

  const calculateSubtotal = () => {
    return cart.reduce((total, item) => total + item.totalPrice, 0)
  }

  const calculateDiscount = () => {
    const subtotal = calculateSubtotal()
    return (subtotal * discount) / 100
  }

  const calculateTax = () => {
    const subtotal = calculateSubtotal()
    const discountAmount = calculateDiscount()
    return ((subtotal - discountAmount) * tax) / 100
  }

  const calculateTotal = () => {
    const subtotal = calculateSubtotal()
    const discountAmount = calculateDiscount()
    const taxAmount = calculateTax()
    return subtotal - discountAmount + taxAmount
  }

  const processPayment = async () => {
    if (cart.length === 0) {
      alert('Keranjang belanja kosong!')
      return
    }

    if (!paymentMethod) {
      alert('Silakan pilih metode pembayaran!')
      return
    }

    setIsLoading(true)

    try {
      // TODO: Implementasi API call untuk menyimpan transaksi
      const saleData = {
        items: cart,
        subtotal: calculateSubtotal(),
        discount: calculateDiscount(),
        tax: calculateTax(),
        total: calculateTotal(),
        paymentMethod,
        customerName
      }

      console.log('Processing payment:', saleData)

      // Simulasi proses pembayaran
      await new Promise(resolve => setTimeout(resolve, 2000))

      // Simpan transaksi untuk preview struk
      const transactionData = {
        id: `TRX-${Date.now()}`,
        date: new Date().toLocaleString('id-ID'),
        items: cart,
        subtotal: calculateSubtotal(),
        discount: calculateDiscount(),
        tax: calculateTax(),
        total: calculateTotal(),
        paymentMethod,
        customerName: customerName || 'Pelanggan',
        cashier: user?.name || 'Kasir'
      }

      setLastTransaction(transactionData)
      setShowReceiptModal(true)
    } catch (error) {
      alert('Terjadi kesalahan saat memproses pembayaran')
    } finally {
      setIsLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount)
  }

  const groupedMenuItems = menuItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = []
    }
    acc[item.category].push(item)
    return acc
  }, {} as Record<string, typeof menuItems>)

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Penjualan</h1>
          <p className="text-gray-600">Buat transaksi penjualan baru</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Menu Items */}
          <div className="lg:col-span-2 space-y-4">
            {Object.entries(groupedMenuItems).map(([category, items]) => (
              <Card key={category}>
                <CardHeader>
                  <CardTitle className="text-lg">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        className="border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                        onClick={() => addToCart(item)}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-medium text-gray-900">{item.name}</h3>
                          <Badge variant={item.stock > 10 ? 'default' : 'destructive'}>
                            {item.stock}
                          </Badge>
                        </div>
                        <p className="text-lg font-bold text-red-600">
                          {formatCurrency(item.price)}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Cart & Payment */}
          <div className="space-y-4">
            {/* Cart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Keranjang</span>
                  {cart.length > 0 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={clearCart}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Kosongkan
                    </Button>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <p className="text-gray-500 text-center py-4">Keranjang kosong</p>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-sm text-gray-500">{formatCurrency(item.price)}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Payment Details */}
            {cart.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Detail Pembayaran</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Customer Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Pelanggan (Opsional)
                    </label>
                    <Input
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Masukkan nama pelanggan"
                    />
                  </div>

                  {/* Payment Method */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Metode Pembayaran
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        variant={paymentMethod === 'cash' ? 'default' : 'outline'}
                        onClick={() => setPaymentMethod('cash')}
                        className="flex items-center justify-center"
                      >
                        <DollarSign className="h-4 w-4 mr-2" />
                        Tunai
                      </Button>
                      <Button
                        variant={paymentMethod === 'card' ? 'default' : 'outline'}
                        onClick={() => setPaymentMethod('card')}
                        className="flex items-center justify-center"
                      >
                        <CreditCard className="h-4 w-4 mr-2" />
                        Kartu
                      </Button>
                    </div>
                  </div>

                  {/* Discount */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Diskon (%)
                    </label>
                    <Input
                      type="number"
                      value={discount}
                      onChange={(e) => setDiscount(Number(e.target.value))}
                      min="0"
                      max="100"
                      placeholder="0"
                    />
                  </div>

                  <Separator />

                  {/* Price Breakdown */}
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Subtotal:</span>
                      <span>{formatCurrency(calculateSubtotal())}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-red-600">
                        <span>Diskon ({discount}%):</span>
                        <span>-{formatCurrency(calculateDiscount())}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Pajak ({tax}%):</span>
                      <span>{formatCurrency(calculateTax())}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total:</span>
                      <span className="text-red-600">{formatCurrency(calculateTotal())}</span>
                    </div>
                  </div>

                  {/* Process Payment Button */}
                  <Button
                    onClick={processPayment}
                    disabled={isLoading || !paymentMethod}
                    className="w-full"
                    size="lg"
                  >
                    {isLoading ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Memproses...
                      </>
                    ) : (
                      <>
                        <Receipt className="h-4 w-4 mr-2" />
                        Proses Pembayaran
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Receipt Preview Modal */}
        <Dialog open={showReceiptModal} onOpenChange={setShowReceiptModal}>
          <DialogContent className="max-w-md mx-auto">
            <DialogHeader>
              <DialogTitle>Preview Struk</DialogTitle>
              <DialogDescription>
                Preview struk transaksi Anda
              </DialogDescription>
            </DialogHeader>
            
            {lastTransaction && (
              <div className="space-y-4">
                {/* Receipt Preview */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-sm font-mono">
                  {/* Header */}
                  <div className="text-center mb-4">
                    <h2 className="text-lg font-bold">BAKSO CAK ROSO</h2>
                    <p className="text-xs text-gray-600">Jl. Contoh No. 123, Jakarta</p>
                    <p className="text-xs text-gray-600">Telp: 021-12345678</p>
                    <div className="border-t border-b border-gray-300 py-1 mt-2">
                      <p className="text-xs">================================</p>
                    </div>
                  </div>

                  {/* Transaction Info */}
                  <div className="mb-4">
                    <p className="text-xs">No: {lastTransaction.id}</p>
                    <p className="text-xs">Tanggal: {lastTransaction.date}</p>
                    <p className="text-xs">Kasir: {lastTransaction.cashier}</p>
                    {lastTransaction.customerName && (
                      <p className="text-xs">Pelanggan: {lastTransaction.customerName}</p>
                    )}
                  </div>

                  {/* Items */}
                  <div className="mb-4">
                    <div className="border-t border-b border-gray-300 py-1">
                      <p className="text-xs">================================</p>
                    </div>
                    {lastTransaction.items.map((item: CartItem, index: number) => (
                      <div key={index} className="flex justify-between mb-1">
                        <div className="flex-1">
                          <p className="text-xs">{item.quantity}x {item.name}</p>
                        </div>
                        <p className="text-xs text-right">{formatCurrency(item.totalPrice)}</p>
                      </div>
                    ))}
                    <div className="border-t border-b border-gray-300 py-1">
                      <p className="text-xs">================================</p>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-xs">Subtotal:</span>
                      <span className="text-xs">{formatCurrency(lastTransaction.subtotal)}</span>
                    </div>
                    {lastTransaction.discount > 0 && (
                      <div className="flex justify-between">
                        <span className="text-xs">Diskon:</span>
                        <span className="text-xs">-{formatCurrency(lastTransaction.discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-xs">Pajak ({tax}%):</span>
                      <span className="text-xs">{formatCurrency(lastTransaction.tax)}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                      <span className="text-xs">TOTAL:</span>
                      <span className="text-xs">{formatCurrency(lastTransaction.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs">Bayar:</span>
                      <span className="text-xs">{formatCurrency(lastTransaction.total)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-xs">Kembali:</span>
                      <span className="text-xs">Rp 0</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 pt-2 border-t border-gray-300">
                    <p className="text-xs text-center">================================</p>
                    <p className="text-xs text-center mt-2">TERIMA KASIH</p>
                    <p className="text-xs text-center">Selamat Menikmati</p>
                    <p className="text-xs text-center mt-2">Bakso Cak Roso</p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      setShowReceiptModal(false)
                      clearCart()
                    }}
                    className="flex-1"
                  >
                    <X className="h-4 w-4 mr-2" />
                    Tutup
                  </Button>
                  <Button
                    onClick={() => {
                      // TODO: Implementasi cetak struk
                      alert('Fitur cetak struk akan segera tersedia')
                      setShowReceiptModal(false)
                      clearCart()
                    }}
                    className="flex-1"
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Cetak Struk
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  )
}