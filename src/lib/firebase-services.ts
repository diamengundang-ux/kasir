import { adminDb, adminAuth } from './firebase-admin'
import { collection, doc, setDoc, getDoc, getDocs, updateDoc, deleteDoc, query, where, orderBy, limit, Timestamp } from 'firebase/firestore'
import { db } from './firebase'

// User Management
export const userService = {
  async createUser(userData: any) {
    try {
      // Create user in Firebase Auth
      const userRecord = await adminAuth.createUser({
        email: userData.email,
        password: userData.password,
        displayName: userData.name
      })

      // Create user document in Firestore
      await adminDb.collection('users').doc(userRecord.uid).set({
        id: userRecord.uid,
        email: userData.email,
        name: userData.name,
        role: userData.role || 'KARYAWAN',
        isActive: userData.isActive ?? true,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      })

      return { success: true, uid: userRecord.uid }
    } catch (error) {
      console.error('Error creating user:', error)
      return { success: false, error }
    }
  },

  async getUser(uid: string) {
    try {
      const userDoc = await adminDb.collection('users').doc(uid).get()
      if (userDoc.exists) {
        return { success: true, data: userDoc.data() }
      }
      return { success: false, error: 'User not found' }
    } catch (error) {
      console.error('Error getting user:', error)
      return { success: false, error }
    }
  },

  async getAllUsers() {
    try {
      const usersSnapshot = await adminDb.collection('users').orderBy('createdAt', 'desc').get()
      const users = usersSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: users }
    } catch (error) {
      console.error('Error getting all users:', error)
      return { success: false, error }
    }
  },

  async updateUser(uid: string, userData: any) {
    try {
      await adminDb.collection('users').doc(uid).update({
        ...userData,
        updatedAt: Timestamp.now()
      })
      return { success: true }
    } catch (error) {
      console.error('Error updating user:', error)
      return { success: false, error }
    }
  },

  async deleteUser(uid: string) {
    try {
      await adminAuth.deleteUser(uid)
      await adminDb.collection('users').doc(uid).delete()
      return { success: true }
    } catch (error) {
      console.error('Error deleting user:', error)
      return { success: false, error }
    }
  }
}

// Employee Management
export const employeeService = {
  async createEmployee(employeeData: any) {
    try {
      const docRef = adminDb.collection('employees').doc()
      await docRef.set({
        id: docRef.id,
        ...employeeData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error creating employee:', error)
      return { success: false, error }
    }
  },

  async getAllEmployees() {
    try {
      const employeesSnapshot = await adminDb.collection('employees').orderBy('createdAt', 'desc').get()
      const employees = employeesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: employees }
    } catch (error) {
      console.error('Error getting all employees:', error)
      return { success: false, error }
    }
  },

  async updateEmployee(id: string, employeeData: any) {
    try {
      await adminDb.collection('employees').doc(id).update({
        ...employeeData,
        updatedAt: Timestamp.now()
      })
      return { success: true }
    } catch (error) {
      console.error('Error updating employee:', error)
      return { success: false, error }
    }
  },

  async deleteEmployee(id: string) {
    try {
      await adminDb.collection('employees').doc(id).delete()
      return { success: true }
    } catch (error) {
      console.error('Error deleting employee:', error)
      return { success: false, error }
    }
  }
}

// Menu Management
export const menuService = {
  async createMenuItem(menuData: any) {
    try {
      const docRef = adminDb.collection('menuItems').doc()
      await docRef.set({
        id: docRef.id,
        ...menuData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error creating menu item:', error)
      return { success: false, error }
    }
  },

  async getAllMenuItems() {
    try {
      const menuSnapshot = await adminDb.collection('menuItems').orderBy('createdAt', 'desc').get()
      const menuItems = menuSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: menuItems }
    } catch (error) {
      console.error('Error getting all menu items:', error)
      return { success: false, error }
    }
  },

  async updateMenuItem(id: string, menuData: any) {
    try {
      await adminDb.collection('menuItems').doc(id).update({
        ...menuData,
        updatedAt: Timestamp.now()
      })
      return { success: true }
    } catch (error) {
      console.error('Error updating menu item:', error)
      return { success: false, error }
    }
  },

  async deleteMenuItem(id: string) {
    try {
      await adminDb.collection('menuItems').doc(id).delete()
      return { success: true }
    } catch (error) {
      console.error('Error deleting menu item:', error)
      return { success: false, error }
    }
  }
}

// Category Management
export const categoryService = {
  async createCategory(categoryData: any) {
    try {
      const docRef = adminDb.collection('categories').doc()
      await docRef.set({
        id: docRef.id,
        ...categoryData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error creating category:', error)
      return { success: false, error }
    }
  },

  async getAllCategories() {
    try {
      const categoriesSnapshot = await adminDb.collection('categories').orderBy('createdAt', 'desc').get()
      const categories = categoriesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: categories }
    } catch (error) {
      console.error('Error getting all categories:', error)
      return { success: false, error }
    }
  },

  async updateCategory(id: string, categoryData: any) {
    try {
      await adminDb.collection('categories').doc(id).update({
        ...categoryData,
        updatedAt: Timestamp.now()
      })
      return { success: true }
    } catch (error) {
      console.error('Error updating category:', error)
      return { success: false, error }
    }
  },

  async deleteCategory(id: string) {
    try {
      await adminDb.collection('categories').doc(id).delete()
      return { success: true }
    } catch (error) {
      console.error('Error deleting category:', error)
      return { success: false, error }
    }
  }
}

// Sales Management
export const salesService = {
  async createSale(saleData: any) {
    try {
      const docRef = adminDb.collection('sales').doc()
      const saleWithId = {
        id: docRef.id,
        ...saleData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      }
      await docRef.set(saleWithId)
      return { success: true, id: docRef.id, data: saleWithId }
    } catch (error) {
      console.error('Error creating sale:', error)
      return { success: false, error }
    }
  },

  async getAllSales() {
    try {
      const salesSnapshot = await adminDb.collection('sales').orderBy('createdAt', 'desc').get()
      const sales = salesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: sales }
    } catch (error) {
      console.error('Error getting all sales:', error)
      return { success: false, error }
    }
  },

  async getSalesByDateRange(startDate: Date, endDate: Date) {
    try {
      const startTimestamp = Timestamp.fromDate(startDate)
      const endTimestamp = Timestamp.fromDate(endDate)
      
      const salesSnapshot = await adminDb
        .collection('sales')
        .where('createdAt', '>=', startTimestamp)
        .where('createdAt', '<=', endTimestamp)
        .orderBy('createdAt', 'desc')
        .get()
      
      const sales = salesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: sales }
    } catch (error) {
      console.error('Error getting sales by date range:', error)
      return { success: false, error }
    }
  }
}

// Promo Management
export const promoService = {
  async createPromo(promoData: any) {
    try {
      const docRef = adminDb.collection('promos').doc()
      await docRef.set({
        id: docRef.id,
        ...promoData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now()
      })
      return { success: true, id: docRef.id }
    } catch (error) {
      console.error('Error creating promo:', error)
      return { success: false, error }
    }
  },

  async getAllPromos() {
    try {
      const promosSnapshot = await adminDb.collection('promos').orderBy('createdAt', 'desc').get()
      const promos = promosSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      return { success: true, data: promos }
    } catch (error) {
      console.error('Error getting all promos:', error)
      return { success: false, error }
    }
  },

  async updatePromo(id: string, promoData: any) {
    try {
      await adminDb.collection('promos').doc(id).update({
        ...promoData,
        updatedAt: Timestamp.now()
      })
      return { success: true }
    } catch (error) {
      console.error('Error updating promo:', error)
      return { success: false, error }
    }
  },

  async deletePromo(id: string) {
    try {
      await adminDb.collection('promos').doc(id).delete()
      return { success: true }
    } catch (error) {
      console.error('Error deleting promo:', error)
      return { success: false, error }
    }
  }
}