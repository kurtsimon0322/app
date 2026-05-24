import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
// import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
// import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyChmsoZU2xrBRMYvx1HKi1l0jpQuOcwjyY",
  authDomain: "EMSMobile.firebaseapp.com",
  projectId: "emsmobile-a78e0",
  storageBucket: "emsmobile-a78e0.firebasestorage.app",
  messagingSenderId: "789108405430",
  appId: "1:789108405430:ios:80869f17ca1b6548a32217"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Uncomment when needed:
// export const auth = initializeAuth(app);
// export const storage = getStorage(app);
