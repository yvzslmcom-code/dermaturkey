/**
 * HekimBul — Firebase Admin SDK (sadece server-side)
 * Next.js API Routes, getServerSideProps, vb. içinde kullan.
 * Tarayıcıda import etme.
 */

import { getApps, initializeApp, cert, type App } from "firebase-admin/app";
import { getAuth, type Auth } from "firebase-admin/auth";
import { getFirestore, type Firestore } from "firebase-admin/firestore";
import { getStorage, type Storage } from "firebase-admin/storage";

function getAdminApp(): App {
  const existing = getApps().find((a) => a.name === "[DEFAULT]");
  if (existing) return existing as App;

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Firebase Admin config eksik. .env.local içinde FIREBASE_ADMIN_PROJECT_ID, " +
        "FIREBASE_ADMIN_CLIENT_EMAIL, FIREBASE_ADMIN_PRIVATE_KEY tanımlayın " +
        "veya GOOGLE_APPLICATION_CREDENTIALS ile service account JSON kullanın."
    );
  }

  return initializeApp({
    credential: cert({
      projectId,
      clientEmail,
      privateKey,
    }),
    projectId,
  });
}

let adminApp: App;
let adminAuth: Auth;
let adminDb: Firestore;
let adminStorage: Storage;

export function getAdminFirebaseApp(): App {
  if (!adminApp) adminApp = getAdminApp();
  return adminApp;
}

export function getAdminAuth(): Auth {
  if (!adminAuth) adminAuth = getAuth(getAdminFirebaseApp());
  return adminAuth;
}

export function getAdminFirestore(): Firestore {
  if (!adminDb) adminDb = getFirestore(getAdminFirebaseApp());
  return adminDb;
}

export function getAdminStorage(): Storage {
  if (!adminStorage) adminStorage = getStorage(getAdminFirebaseApp());
  return adminStorage;
}
