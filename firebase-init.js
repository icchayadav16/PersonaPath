// personapath/firebase-init.js

// 🚨 IMPORTANT: REPLACE THE PLACEHOLDERS BELOW WITH YOUR OWN FIREBASE CONFIG!
const firebaseConfig = {
  apiKey: "AIzaSyBl6oTCQ-UIl5jS8khxd52UeRw-M0Iqfwc",
  authDomain: "personapath-d1a82.firebaseapp.com",
  projectId: "personapath-d1a82",
  storageBucket: "personapath-d1a82.firebasestorage.app",
  messagingSenderId: "1003636373899",
  appId: "1:1003636373899:web:f255372e1b4d674825978e",
  measurementId: "G-25MYKYWDX7"
};
// Use Firebase Modular SDK (v10.5.0 for stability)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { 
    getAuth, 
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-auth.js";
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc 
} from "https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js";

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Export initialized services
export const auth = getAuth(app);
export const db = getFirestore(app);

// Export Firebase methods used by other files
export { 
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    doc, 
    setDoc,
    getDoc
};