import { NextRequest, NextResponse } from 'next/server'
import { promoService } from '@/lib/firebase-services'

// PUT update promo
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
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

    const result = await promoService.updatePromo(id, promoData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal memperbarui promo' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Promo berhasil diperbarui'
    })
  } catch (error) {
    console.error('Update promo error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// DELETE promo
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const result = await promoService.deletePromo(id)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menghapus promo' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Promo berhasil dihapus'
    })
  } catch (error) {
    console.error('Delete promo error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}