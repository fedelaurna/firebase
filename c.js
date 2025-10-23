// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCbkZO2YcQ-K6dTQ1PeWSLOxg7XT682kVo",
  authDomain: "clase-prueba-d6b50.firebaseapp.com",
  projectId: "clase-prueba-d6b50",
  storageBucket: "clase-prueba-d6b50.firebasestorage.app",
  messagingSenderId: "951143503937",
  appId: "1:951143503937:web:63b4e9cd0471d7ccba4ec0",
  measurementId: "G-H5FDVGLWNF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);