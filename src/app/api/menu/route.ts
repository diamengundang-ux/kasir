import { NextRequest, NextResponse } from 'next/server'
import { menuService } from '@/lib/firebase-services'

// GET all menu items
export async function GET() {
  try {
    const result = await menuService.getAllMenuItems()
    
    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal mengambil data menu' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: result.data
    })
  } catch (error) {
    console.error('Get menu items error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// POST create new menu item
export async function POST(request: NextRequest) {
  try {
    const menuData = await request.json()

    // Validate required fields
    if (!menuData.name || !menuData.price || !menuData.categoryId) {
      return NextResponse.json(
        { message: 'Nama, harga, dan kategori wajib diisi' },
        { status: 400 }
      )
    }

    // Validate price
    if (isNaN(menuData.price) || menuData.price <= 0) {
      return NextResponse.json(
        { message: 'Harga harus berupa angka positif' },
        { status: 400 }
      )
    }

    const result = await menuService.createMenuItem(menuData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menambahkan menu' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Menu berhasil ditambahkan',
      id: result.id
    })
  } catch (error) {
    console.error('Create menu item error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}