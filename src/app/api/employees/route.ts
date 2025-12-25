import { NextRequest, NextResponse } from 'next/server'
import { employeeService } from '@/lib/firebase-services'

// GET all employees
export async function GET() {
  try {
    const result = await employeeService.getAllEmployees()
    
    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal mengambil data karyawan' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      data: result.data
    })
  } catch (error) {
    console.error('Get employees error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}

// POST create new employee
export async function POST(request: NextRequest) {
  try {
    const employeeData = await request.json()

    // Validate required fields
    if (!employeeData.name || !employeeData.email || !employeeData.pin) {
      return NextResponse.json(
        { message: 'Nama, email, dan PIN wajib diisi' },
        { status: 400 }
      )
    }

    // Validate PIN format
    if (!/^\d{4}$/.test(employeeData.pin)) {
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

    const result = await employeeService.createEmployee(employeeData)

    if (!result.success) {
      return NextResponse.json(
        { message: 'Gagal menambahkan karyawan' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Karyawan berhasil ditambahkan',
      id: result.id
    })
  } catch (error) {
    console.error('Create employee error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}