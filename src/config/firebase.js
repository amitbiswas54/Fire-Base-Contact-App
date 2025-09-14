// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import{ getFirestore } from "firebase/firestore";   
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6u-CfHnKjfu94JBd5TIba5JhJ90ZzMWg",
  authDomain: "vite-contact-bf155.firebaseapp.com",
  projectId: "vite-contact-bf155",
  storageBucket: "vite-contact-bf155.firebasestorage.app",
  messagingSenderId: "632190647825",
  appId: "1:632190647825:web:82d7b43ec6de8ad7357bb0"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); 