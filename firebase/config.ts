import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBuPxgWPWsZteMyY8rxLbPBwbBaqTntx1g",
  authDomain: "djsounds-events.firebaseapp.com",
  projectId: "djsounds-events",
  storageBucket: "djsounds-events.firebasestorage.app",
  messagingSenderId: "364894955506",
  appId: "1:364894955506:web:aab157ea5483c67e636d6b",
  measurementId: "G-2RRH1G98NV",
};

const app =
  getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApp();

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;