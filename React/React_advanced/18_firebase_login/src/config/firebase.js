
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyCYR0jYjaPyuRaR_bJcq-DcPmxxP-uDbYc",
  authDomain: "react-firebase-6ea56.firebaseapp.com",
  projectId: "react-firebase-6ea56",
  storageBucket: "react-firebase-6ea56.firebasestorage.app",
  messagingSenderId: "424098212493",
  appId: "1:424098212493:web:f3e83982b2f56e6d18d0c4",
  measurementId: "G-KES1P8LPVW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)













