import { initializeApp } from "firebase/app"
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
   apiKey: process.env.VITE_apiKey,
   authDomain: process.env.VITE_authDomain,
   projectId: process.env.VITE_projectId,
   storageBucket: process.env.VITE_storageBucket,
   messagingSenderId: process.env.VITE_messagingSenderId,
   appId: process.env.VITE_appId
 };

 // Initialize firebase
 const firebaseApp = initializeApp(firebaseConfig);
 
 // Initialize database
 const db = getFirestore(firebaseApp)

export default db;

