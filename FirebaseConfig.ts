import { initializeApp, getApps, getApp } from 'firebase/app';
import * as firebaseAuth from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

/**
 * Konfigurasi Firebase Web App.
 * Ganti nilai placeholder di bawah ini dengan konfigurasi dari:
 * Firebase Console -> Project Settings -> Your apps -> Web App (</>)
 */
const firebaseConfig = {
  apiKey: 'AIzaSyA1f2YpqCl3y84CGTYY1B9dmolDEqY4bh4',
  authDomain: 'pemrograman-mobile-5c099.firebaseapp.com',
  projectId: 'pemrograman-mobile-5c099',
  storageBucket: 'pemrograman-mobile-5c099.firebasestorage.app',
  messagingSenderId: '833970606894',
  appId: '1:833970606894:web:d4b4a1de2f2298e4c4e0bf',
  measurementId: 'G-9GDHC51MDE',
};

/**
 * Opsional: Isi Client ID dari Google Cloud / Firebase Console jika ingin
 * menjalankan Login Google secara native di Android/iOS (Expo Go).
 * Untuk Expo Web, Google Sign-In memakai popup Firebase tanpa perlu mengisi ini.
 */
export const GOOGLE_AUTH_CONFIG = {
  webClientId: '',
  androidClientId: '',
  iosClientId: '',
};

export const isFirebaseConfigured = !firebaseConfig.apiKey.startsWith('GANTI_');

export const FIREBASE_APP =
  getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

function createFirebaseAuth(): firebaseAuth.Auth {
  if (Platform.OS !== 'web') {
    const getReactNativePersistence = (
      firebaseAuth as unknown as {
        getReactNativePersistence?: (storage: typeof AsyncStorage) => firebaseAuth.Persistence;
      }
    ).getReactNativePersistence;

    if (getReactNativePersistence) {
      try {
        return firebaseAuth.initializeAuth(FIREBASE_APP, {
          persistence: getReactNativePersistence(AsyncStorage),
        });
      } catch {
        // Fallback jika auth sudah terinisialisasi saat Fast Refresh
        return firebaseAuth.getAuth(FIREBASE_APP);
      }
    }
  }
  return firebaseAuth.getAuth(FIREBASE_APP);
}

export const FIREBASE_AUTH = createFirebaseAuth();
export const FIREBASE_DB = getFirestore(FIREBASE_APP);
