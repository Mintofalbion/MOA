import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyBkjYOvcR2dvZGZ-_cizu4qJo2BO7kryis",
  authDomain: "mintofalbion-18e80.firebaseapp.com",
  databaseURL: "https://mintofalbion-18e80-default-rtdb.firebaseio.com",
  projectId: "mintofalbion-18e80",
  storageBucket: "mintofalbion-18e80.firebasestorage.app",
  messagingSenderId: "119620484558",
  appId: "1:119620484558:web:YOUR_APP_ID"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database };
