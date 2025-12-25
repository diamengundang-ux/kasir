import { NextRequest, NextResponse } from 'next/server'
import { employeeService } from '@/lib/firebase-services'

// PUT update employee
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const employeeData = await request.json()

    // Validate required fields
    if (!employeeData.name || !employeeData.email) {
      return NextResponse.json(
        { message: 'Nama dan email wajib diisi' },
        { status: 400 }
      )
    }

    // Validate PIN if provided
    if (employeeData.pin && !/^\d{4}$/.test(employeeData.pin)) {
      return NextResponse.json(
        { message: 'PIN harus 4 digit angka' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(employeeData.email)) {
      return NextResponse.json(
        { message: 'Format email tidak valid' },
        { status: 400 }
      )
    }

    const result = await employeeService.updateEmployee(id, employeeData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal memperbarui karyawan' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Karyawan berhasil diperbarui'
    })
  } catch (error) {
    console.error('Update employee error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// DELETE employee
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const result = await employeeService.deleteEmployee(id)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menghapus karyawan' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Karyawan berhasil dihapus'
    })
  } catch (error) {
    console.error('Delete employee error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}