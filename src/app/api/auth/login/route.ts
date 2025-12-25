import { NextRequest, NextResponse } from 'next/server'
import { employeeService } from '@/lib/firebase-services'

export async function POST(request: NextRequest) {
  try {
    const { pin } = await request.json()

    if (!pin || pin.length !== 4) {
      return NextResponse.json(
        { message: 'PIN harus 4 digit' },
        { status: 400 }
      )
    }

    // Cari employee berdasarkan PIN (sementara plain text)
    const employeesResult = await employeeService.getAllEmployees()
    
    if (!employeesResult.success) {
      return NextResponse.json(
        { message: 'Terjadi kesalahan server' },
        { status: 500 }
      )
    }

    const employee = employeesResult.data.find((emp: any) => 
      emp.pin === pin && emp.isActive === true
    )

    if (!employee) {
      return NextResponse.json(
        { message: 'PIN tidak valid atau karyawan tidak aktif' },
        { status: 401 }
      )
    }

    // Return user data (tanpa password/PIN)
    const user = {
      id: employee.id,
      name: employee.name,
      email: employee.email,
      role: employee.role
    }

    return NextResponse.json({
      message: 'Login berhasil',
      user
    })

  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { message: 'Terjadi kesalahan server' },
      { status: 500 }
    )
  }
}