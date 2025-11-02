// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC5Suxk7SHNoCPFR6AFIjcRefEXnLlj4Q0",
  authDomain: "nancy-67962.firebaseapp.com",
  projectId: "nancy-67962",
  storageBucket: "nancy-67962.firebasestorage.app",
  messagingSenderId: "957770482977",
  appId: "1:957770482977:web:1a7b0ea8d3974e98f7aa60",
  measurementId: "G-QXSQZ761Q7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig;
