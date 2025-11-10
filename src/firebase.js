import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyCFQMO54KF9q0VgJXgcAkunprlBKLF4ZzA",
  authDomain: "food-65887.firebaseapp.com",
  databaseURL: "https://food-65887-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "food-65887",
  storageBucket: "food-65887.appspot.com",
  messagingSenderId: "724405797541",
  appId: "1:724405797541:web:a00dd905bb1d579391034c"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db };