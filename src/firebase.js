// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH8nFuaGX-C41Fj0FMyT8HAV-lmpaB3sw",
  authDomain: "the-daily-coffee-brew.firebaseapp.com",
  projectId: "the-daily-coffee-brew",
  storageBucket: "the-daily-coffee-brew.firebasestorage.app",
  messagingSenderId: "601826021211",
  appId: "1:601826021211:web:7eae54de943d830984147e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth service and export it for AuthContext
export const auth = getAuth(app);
export default app;