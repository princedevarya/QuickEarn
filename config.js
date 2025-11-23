// config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, onValue, remove, update, get, child } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
    // PASTE YOUR API KEYS HERE AGAIN
    apiKey: "AIzaSyBw10FJnOSuQRRPD0yZ5dan_tW9DUbi2Tg",
    authDomain: "quickskill-real.firebaseapp.com",
    databaseURL: "https://quickskill-real-default-rtdb.firebaseio.com",
    projectId: "quickskill-real",
    storageBucket: "quickskill-real.firebasestorage.app",
    messagingSenderId: "326604094074",
    appId: "1:326604094074:web:d4e4377e979997f62559c3",
    measurementId: "G-DDDRRM363W"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);

// EXPORT 'update' WAS MISSING BEFORE - IT IS HERE NOW
export { db, auth, ref, set, onValue, remove, update, get, child, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, updateProfile };