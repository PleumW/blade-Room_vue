// Firebase Core
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase Config (ของคุณ)
const firebaseConfig = {
  apiKey: "AIzaSyDMPjunb9DESGNDeJjSza8x1wjLxyh7Jls",
  authDomain: "phuwapol-7bdd1.firebaseapp.com",
  projectId: "phuwapol-7bdd1",
  storageBucket: "phuwapol-7bdd1.firebasestorage.app",
  messagingSenderId: "703779200218",
  appId: "1:703779200218:web:b45b638d16ceb9f5cd59e3",
  measurementId: "G-E6HX4Y4Z4H"
};

// Init Firebase
const app = initializeApp(firebaseConfig);

// เปิดใช้งาน Firestore Database
export const db = getFirestore(app);