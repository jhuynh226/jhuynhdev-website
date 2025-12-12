// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getDatabase, ref, set, get, increment, update } from 'firebase/database';
// import { getAnalytics } from "firebase/analytics";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBGgAdV34yu95mT5g3ZCw9JijrdudM-7Fs",
  authDomain: "personal-website-stats-383fe.firebaseapp.com",
  databaseURL: "https://personal-website-stats-383fe-default-rtdb.firebaseio.com",
  projectId: "personal-website-stats-383fe",
  storageBucket: "personal-website-stats-383fe.firebasestorage.app",
  messagingSenderId: "895298080318",
  appId: "1:895298080318:web:66345acb3680fa5728cb6f",
  measurementId: "G-6RNN0TEX4F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
// const analytics = getAnalytics(app);

export { database, ref, set, get, increment, update };