import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";

// TODO: import auth from your firebase config file

export async function signUpWithEmail(email, password) {
  try {
    // create use with email and password, pass auth from config and email and password args

    const userCredential= null

    // return user from userCredentials.user and error null
    return {}
  } catch (error) {
    return { user: null, error: error.message };
  }
}

// Log in with email and password
export async function logInWithEmail(email, password) {
  try {
    // create userCredential from passing auth email and password to the signIn function that was imported
    );
    return { };
  } catch (error) {
    return { user: null, error: error.message };
  }
}

export async function logOut() {
 try {
  // use firebase logout and pass auth into it
  // return error null
  } catch (error) {
    return { error: error.message };
  }
}