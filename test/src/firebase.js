
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC61uJ4Vrc7gdvTWi1sIbGRA7En2pXlq7I",
  authDomain: "reactopedia-b9132.firebaseapp.com",
  projectId: "reactopedia-b9132",
  storageBucket: "reactopedia-b9132.firebasestorage.app",
  messagingSenderId: "1027365569153",
  appId: "1:1027365569153:web:0e718678ac008b2c254380",
  measurementId: "G-BSCMCVFFC8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);