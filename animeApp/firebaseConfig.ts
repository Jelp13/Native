import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBCropIrdyQGBxACacl0ZiEuDhsaybrdR4",
  authDomain: "favoritosnative.firebaseapp.com",
  projectId: "favoritosnative",
  storageBucket: "favoritosnative.firebasestorage.app",
  messagingSenderId: "376365946128",
  appId: "1:376365946128:web:a42d7b5b0e9d7036e88195",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
