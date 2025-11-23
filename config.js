
// config.js
// IMPORT Firebase Functions
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getDatabase, ref, set, onValue, remove } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// PASTE YOUR FIREBASE CONFIG HERE (Replace the X's with your actual code from Step 1)
const firebaseConfig = {
    apiKey: "AIzaSyBw10FJnOSuQRRPD0yZ5dan_tW9DUbi2Tg",
    authDomain: "quickskill-XXXX.firebaseapp.com",
    databaseURL: "https://quickskill-real-default-rtdb.firebaseio.com",
    projectId: "quickskill-real",
    storageBucket: "quickskill-real.firebasestorage.app",
    messagingSenderId: "326604094074",
    appId: "1:326604094074:web:d4e4377e979997f62559c3",
    measurementId: "G-DDDRRM363W"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export { db, ref, set, onValue, remove };