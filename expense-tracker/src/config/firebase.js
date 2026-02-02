// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAEgmAVhx5EHhwPZ7kNWzDrAo6dtAYYIrM",
  authDomain: "expense-tracker-aaskit.firebaseapp.com",
  projectId: "expense-tracker-aaskit",
  storageBucket: "expense-tracker-aaskit.firebasestorage.app",
  messagingSenderId: "797423232261",
  appId: "1:797423232261:web:0b6729deffdbce324dc36c",
  measurementId: "G-6387RLJJWH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);