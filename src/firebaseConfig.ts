
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDLlNCEqwUXCIwpr1SPG39h4-nrfR6SS7w",
  authDomain: "pgpbl2026-9f522.firebaseapp.com",
  databaseURL: "https://pgpbl2026-9f522-default-rtdb.firebaseio.com",
  projectId: "pgpbl2026-9f522",
  storageBucket: "pgpbl2026-9f522.firebasestorage.app",
  messagingSenderId: "365345347716",
  appId: "1:365345347716:web:5de9f4d4402975c81e8ad1"
};

// Initialize Firebase only once
const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

// Initialize Realtime Database
const db = getDatabase(app);

// Export Firebase instances
export { app, db };

