// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCHVTAwTSId61KXYbxo7pnL03AGNHb2EVI",
  authDomain: "netflix-gpt-3a0c2.firebaseapp.com",
  projectId: "netflix-gpt-3a0c2",
  storageBucket: "netflix-gpt-3a0c2.firebasestorage.app",
  messagingSenderId: "811577423244",
  appId: "1:811577423244:web:6865af73fd76688c0cd2a9",
  measurementId: "G-PEL0H6F2RR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// eslint-disable-next-line no-unused-vars
const analytics = getAnalytics(app);

export const auth = getAuth();