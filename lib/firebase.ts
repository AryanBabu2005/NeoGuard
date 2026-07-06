import { initializeApp, getApps, getApp } from "firebase/app"
import { getAuth, GoogleAuthProvider } from "firebase/auth"
import { getFirestore } from "firebase/firestore"

let app: any
let auth: any
let db: any

function initFirebase() {
  //  Prevent Firebase from running during build / SSR
  if (typeof window === "undefined") {
    return { app: null, auth: null, db: null }
  }

  if (app) return { app, auth, db }

  try {
    const firebaseConfig = {
      apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
      measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
    }

    // Initialize Firebase
    app = getApps().length ? getApp() : initializeApp(firebaseConfig)
    auth = getAuth(app)
    db = getFirestore(app)

    return { app, auth, db }
  } catch (error) {
    console.error("Firebase initialization error:", error)
    return { app: null, auth: null, db: null }
  }
}

// ✅ Provider must also be client-only
let googleProvider: GoogleAuthProvider | null = null

if (typeof window !== "undefined") {
  googleProvider = new GoogleAuthProvider()
  googleProvider.setCustomParameters({ prompt: "select_account" })
}

export { initFirebase, googleProvider }