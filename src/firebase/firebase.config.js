// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC2qVDhLqDC-2armZhZ2oLmHOygwNL6F8E",
  authDomain: "lingo-bingo-b8579.firebaseapp.com",
  projectId: "lingo-bingo-b8579",
  storageBucket: "lingo-bingo-b8579.firebasestorage.app",
  messagingSenderId: "1050667535328",
  appId: "1:1050667535328:web:73b6c9839dd7ff8f187985",
  measurementId: "G-QLCRZ3H0LH",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

// Initialize Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Configure Google Auth Provider
googleProvider.setCustomParameters({
  prompt: "select_account",
});

export { auth, googleProvider };
