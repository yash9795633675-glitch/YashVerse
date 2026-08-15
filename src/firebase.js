// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBjVF4f4h4WJvOurmq82xYMlUt-_PcU2tU",
  authDomain: "yashverse-bcc75.firebaseapp.com",
  projectId: "yashverse-bcc75",
  storageBucket: "yashverse-bcc75.firebasestorage.app",
  messagingSenderId: "459770043221",
  appId: "1:459770043221:web:0422d9784780424ea0addc",
};

const app = initializeApp(firebaseConfig);

// Firebase Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;