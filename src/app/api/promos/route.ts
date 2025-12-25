import { NextRequest, NextResponse } from 'next/server'
import { promoService } from '@/lib/firebase-services'

// GET all promos
export async function GET() {
  try {
    const result = await promoService.getAllPromos()
    
    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal mengambil data promo' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: result.data
    })
  } catch (error) {
    console.error('Get promos error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// POST create new promo
export async function POST(request: NextRequest) {
  try {
    const promoData = await request.json()

    // Validate required fields
    if (!promoData.name || !promoData.type) {
      return NextResponse.json(
        { message: 'Nama dan tipe promo wajib diisi' },
        { status: 400 }
      )
    }

    // Validate value
    if (isNaN(promoData.value) || promoData.value < 0) {
      return NextResponse.json(
        { message: 'Nilai promo harus berupa angka non-negatif' },
        { status: 400 }
      )
    }

    // Validate dates
    if (!promoData.startDate || !promoData.endDate) {
      return NextResponse.json(
        { message: 'Tanggal mulai dan berakhir wajib diisi' },
        { status: 400 }
      )
    }

    const result = await promoService.createPromo(promoData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menambahkan promo' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Promo berhasil ditambahkan',
      id: result.id
    })
  } catch (error) {
    console.error('Create promo error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}