import { getApp, getApps, initializeApp } from 'https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js';

const firebaseConfig = {
  apiKey: 'AIzaSyCiwkEOGzJwplGbdGd35oVk-54fMz0T838',
  authDomain: 'poch-ntification.firebaseapp.com',
  databaseURL: 'https://poch-ntification-default-rtdb.asia-southeast1.firebasedatabase.app',
  projectId: 'poch-ntification',
  storageBucket: 'poch-ntification.firebasestorage.app',
  messagingSenderId: '169375707704',
  appId: '1:169375707704:web:cff7f29e9bbaf40ea72ccd',
  measurementId: 'G-X3C2EDECME',
};

const app = getApps().some(({ name }) => name === '[DEFAULT]')
  ? getApp()
  : initializeApp(firebaseConfig);

export async function getAuthSession() {
  const auth = getAuth(app);
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) return null;

  return {
    email: user.email,
    idToken: await user.getIdToken(),
  };
}
