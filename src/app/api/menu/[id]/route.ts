import { NextRequest, NextResponse } from 'next/server'
import { menuService } from '@/lib/firebase-services'

// PUT update menu item
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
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

    const result = await menuService.updateMenuItem(id, menuData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal memperbarui menu' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Menu berhasil diperbarui'
    })
  } catch (error) {
    console.error('Update menu item error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// DELETE menu item
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const result = await menuService.deleteMenuItem(id)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menghapus menu' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Menu berhasil dihapus'
    })
  } catch (error) {
    console.error('Delete menu item error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}