import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDB9C6tTuY-nhgomS7LDJCYSpB3JjEMtLA",
  authDomain: "graded8-df1d0.firebaseapp.com",
  projectId: "graded8-df1d0",
  storageBucket: "graded8-df1d0.firebasestorage.app",
  messagingSenderId: "322641995253",
  appId: "1:322641995253:web:1a70d776c8b12f74e82cbc"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
