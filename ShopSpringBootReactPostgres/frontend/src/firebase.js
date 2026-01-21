import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 👇 PUNE DATELE REALE AICI (doar pentru test)
const firebaseConfig = {
  apiKey: "AIzaSyBX0spJrbOJhL_ahRczRNLzcIeDJOMmZGg",
  authDomain: "springbshop.firebaseapp.com",
  projectId: "springbshop",
  storageBucket: "springbshop.firebasestorage.app",
  messagingSenderId: "47113720822",
  appId: "1:47113720822:web:32871822016ae51b1fadd7",
  measurementId: "G-PK09L2KXD9"
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);


// Păstrăm setarea pentru conexiune stabilă
export const db = initializeFirestore(app, {
    experimentalForceLongPolling: true,
});

console.log("Firebase conectat la proiectul:", firebaseConfig.projectId);
export default app;