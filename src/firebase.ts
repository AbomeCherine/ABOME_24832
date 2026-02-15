import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';


const firebaseConfig = {
  apiKey: "AIzaSyD20af0bDlvEUL_AXGrs1_2x7haKirc0Y0",
  authDomain: "taskbuddy-291a2.firebaseapp.com",
  projectId: "taskbuddy-291a2",
  storageBucket: "taskbuddy-291a2.firebasestorage.app",
  messagingSenderId: "838337628176",
  appId: "1:838337628176:web:41dd7d5cc175c51c31a295"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);