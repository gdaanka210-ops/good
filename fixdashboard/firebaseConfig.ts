import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAhwDPHQvg1p7DFhkliRG82aWERBlnpyE8",
  authDomain: "eeeee-28f1b.firebaseapp.com",
  databaseURL: "https://eeeee-28f1b-default-rtdb.firebaseio.com",
  projectId: "eeeee-28f1b",
  storageBucket: "eeeee-28f1b.firebasestorage.app",
  messagingSenderId: "679290639854",
  appId: "1:679290639854:web:cbaabb1cca037f57296aff",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
export const firestore = getFirestore(app);