import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyATc2QX3_fPIBvVtV0NCdw1NSamOlTwQRI",
  authDomain: "eshop-6f69f.firebaseapp.com",
  projectId: "eshop-6f69f",
  storageBucket: "eshop-6f69f.firebasestorage.app",
  messagingSenderId: "221125062142",
  appId: "1:221125062142:web:8b0f21de63ebb9669a64af",
  measurementId: "G-W663XKR5CL"
};

const firebaseApp = firebase.initializeApp(firebaseConfig);

const db = firebaseApp.firestore();

const auth = firebase.auth();

export { db, auth };