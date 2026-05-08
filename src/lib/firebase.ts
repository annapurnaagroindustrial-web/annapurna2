import { initializeApp } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";
import { getAuth, type Auth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyC3GnSk_7As06Q6AoztBCT5eonTFxg9fU8",
  authDomain: "annapurna-agro-industries1.firebaseapp.com",
  projectId: "annapurna-agro-industries1",
  storageBucket: "annapurna-agro-industries1.firebasestorage.app",
  messagingSenderId: "1047558266048",
  appId: "1:1047558266048:web:1f2f4e2411f5aefa072125",
  measurementId: "G-20WDFEJ2FZ",
};

let db: Firestore;
let auth: Auth;

const isConfigured = Object.values(firebaseConfig).some((v) => v !== "");

if (isConfigured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
}

export { db, auth };
