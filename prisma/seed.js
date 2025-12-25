const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  try {
    // Create categories
    const baksoCategory = await prisma.category.create({
      data: {
        name: 'Bakso',
        description: 'Berbagai jenis bakso'
      }
    })

    const minumanCategory = await prisma.category.create({
      data: {
        name: 'Minuman',
        description: 'Minuman dingin dan panas'
      }
    })

    const lainnyaCategory = await prisma.category.create({
      data: {
        name: 'Lainnya',
        description: 'Menu tambahan'
      }
    })

    console.log('Categories created:', { baksoCategory, minumanCategory, lainnyaCategory })

    // Create menu items
    const menuItems = await prisma.menuItem.createMany({
      data: [
        {
          name: 'Bakso Urat',
          description: 'Bakso dengan daging urat yang kenyal',
          price: 15000,
          categoryId: baksoCategory.id,
          stock: 50,
          minStock: 10
        },
        {
          name: 'Bakso Halus',
          description: 'Bakso dengan tekstur halus dan lembut',
          price: 13000,
          categoryId: baksoCategory.id,
          stock: 50,
          minStock: 10
        },
        {
          name: 'Bakso Telor',
          description: 'Bakso dengan telur puyuh di dalamnya',
          price: 18000,
          categoryId: baksoCategory.id,
          stock: 30,
          minStock: 8
        },
        {
          name: 'Bakso Komplit',
          description: 'Bakso urat, halus, dan telor',
          price: 20000,
          categoryId: baksoCategory.id,
          stock: 25,
          minStock: 5
        },
        {
          name: 'Mie Ayam',
          description: 'Mie ayam dengan kuah kaldu',
          price: 17000,
          categoryId: lainnyaCategory.id,
          stock: 20,
          minStock: 5
        },
        {
          name: 'Es Teh Manis',
          description: 'Teh manis dingin',
          price: 5000,
          categoryId: minumanCategory.id,
          stock: 100,
          minStock: 20
        },
        {
          name: 'Es Jeruk',
          description: 'Jeruk segar dingin',
          price: 7000,
          categoryId: minumanCategory.id,
          stock: 50,
          minStock: 10
        },
        {
          name: 'Teh Hangat',
          description: 'Teh hangat tanpa gula',
          price: 3000,
          categoryId: minumanCategory.id,
          stock: 100,
          minStock: 20
        }
      ]
    })

    console.log('Menu items created:', menuItems)

    // Create employees (PIN akan di-hash nanti)
    const adminUser = await prisma.employee.create({
      data: {
        name: 'Ahmad Wijaya',
        email: 'admin.bakso@example.com',
        pin: '1234', // TODO: Hash this
        role: 'ADMIN'
      }
    })

    const karyawanUser = await prisma.employee.create({
      data: {
        name: 'Siti Nurhaliza',
        email: 'kasir.bakso@example.com',
        pin: '5678', // TODO: Hash this
        role: 'KARYAWAN'
      }
    })

    const employees = [adminUser, karyawanUser]

    console.log('Employees created:', employees)

    // Create promos
    const promos = await prisma.promo.createMany({
      data: [
        {
          name: 'Diskon 10%',
          description: 'Diskon 10% untuk pembelian di atas Rp 50.000',
          type: 'PERCENTAGE',
          value: 10,
          minPurchase: 50000,
          maxDiscount: 10000,
          startDate: new Date(),
          endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 hari dari sekarang
          isActive: true
        },
        {
          name: 'Buy 1 Get 1 Es Teh',
          description: 'Beli 1 Es Teh Manis gratis 1',
          type: 'BUY1GET1',
          value: 0,
          isActive: true,
          startDate: new Date(),
          endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 hari dari sekarang
        }
      ]
    })

    console.log('Promos created:', promos)

    // Create settings
    const settings = await prisma.setting.createMany({
      data: [
        {
          key: 'restaurant_name',
          value: 'Bakso Cak Roso'
        },
        {
          key: 'restaurant_address',
          value: 'Jl. Contoh No. 123, Jakarta'
        },
        {
          key: 'restaurant_phone',
          value: '+62 812-3456-7890'
        },
        {
          key: 'tax_rate',
          value: '10'
        }
      ]
    })

    console.log('Settings created:', settings)

    console.log('Seeding finished successfully!')
  } catch (error) {
    console.error('Seeding error:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()