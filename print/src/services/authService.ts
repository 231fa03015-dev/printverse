import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signInWithPopup,
  signOut,
  UserCredential
} from 'firebase/auth';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db, googleProvider } from '../lib/firebase';

export const loginWithGoogle = async (): Promise<UserCredential> => {
  if (!auth || !db || !googleProvider) {
    throw new Error('Firebase is not initialized. Please check your environment variables.');
  }
  try {
    const userCredential = await signInWithPopup(auth, googleProvider);
    const user = userCredential.user;

    // Check if user exists in Firestore, if not create them
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    if (!userDoc.exists()) {
      await setDoc(doc(db, 'users', user.uid), {
        email: user.email,
        role: 'customer',
        createdAt: serverTimestamp(),
        uid: user.uid,
        displayName: user.displayName,
        photoURL: user.photoURL,
      });
    }

    return userCredential;
  } catch (error: any) {
    console.error('Google Login Error:', error.message);
    throw error;
  }
};

export const registerUser = async (email: string, password: string): Promise<UserCredential> => {
  if (!auth || !db) {
    throw new Error('Firebase is not initialized. Please check your environment variables.');
  }
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Create user document in Firestore
    await setDoc(doc(db, 'users', user.uid), {
      email,
      role: 'customer',
      createdAt: serverTimestamp(),
      uid: user.uid,
    });

    return userCredential;
  } catch (error: any) {
    console.error('Registration Error:', error.message);
    throw error;
  }
};

export const loginUser = async (email: string, password: string): Promise<UserCredential> => {
  if (!auth) {
    throw new Error('Firebase is not initialized. Please check your environment variables.');
  }
  try {
    return await signInWithEmailAndPassword(auth, email, password);
  } catch (error: any) {
    console.error('Login Error:', error.message);
    throw error;
  }
};

export const logoutUser = async (): Promise<void> => {
  if (!auth) {
    throw new Error('Firebase is not initialized. Please check your environment variables.');
  }
  try {
    await signOut(auth);
  } catch (error: any) {
    console.error('Logout Error:', error.message);
    throw error;
  }
};
