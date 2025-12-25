import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'
import { getAnalytics } from 'firebase/analytics'

// Firebase configuration - GANTI dengan konfigurasi Anda
const firebaseConfig = {
  apiKey: "AIzaSyDjSgP-fmwIfe3yEJ2Kz9MjmWmqPd1DIYE",
  authDomain: "bakso-cak-roso.firebaseapp.com",
  projectId: "bakso-cak-roso",
  storageBucket: "bakso-cak-roso.firebasestorage.app",
  messagingSenderId: "931666979826",
  appId: "1:931666979826:web:d92597bb012b1f505e196b",
  measurementId: "G-W73TPXCD8H"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firebase services
export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)

// Initialize Analytics (hanya di browser)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null

export default app