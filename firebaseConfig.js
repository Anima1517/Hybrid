import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCxMQcQ_0Ea8q9VFuNeJQ-FUPPdXkz6lVE",
  authDomain: "hybrid-92d89.firebaseapp.com",
  projectId: "hybrid-92d89",
  storageBucket: "hybrid-92d89.firebasestorage.app",
  messagingSenderId: "389617700042",
  appId: "1:389617700042:web:12bb57241692509afd3833",
  measurementId: "G-PNC719XQPH"
};

// Mencegah error inisialisasi ganda saat Fast Refresh
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Export auth agar bisa di-import di index.tsx
export const auth = getAuth(app);