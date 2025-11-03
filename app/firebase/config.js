// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

// TODO: Create a .env.local file and add your variables from firebase
// Use all caps with snake case type syntax
// then update here by adding to the process.env variable
const firebaseConfig = {
  apiKey: process.env,
  authDomain: process.env,
  projectId: process.env,
  storageBucket: process.env,
  messagingSenderId: process.env,
  appId: process.env,
  measurementId: process.env,
};

// Intialize Firebase
// analytics are optional
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
let analytics;
if (typeof window !== "undefined") {
  analytics = getAnalytics(app);
}
const auth = getAuth(app);
export { app, auth, analytics };
