"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged  } from "firebase/auth";
// import auth from your firebase config
const AuthContext = createContext();

export function AuthProvider({ children }) {
  // create an auth user state
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // TODO: update the auth user state
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    // create a context provider and pass authUser and loading to it
    // wrap the context around children
  );
}
export function useAuth() {
  // create a context by passing AuthContext to use context

  // error handling
  if (context === undefined) {
    throw new Error("useAuth must be used within an Auth Provider");
  }
  // return the context
}
