import { initializeApp, getApps, getApp, cert, ServiceAccount } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getAuth } from 'firebase-admin/auth';
import 'server-only';

const serviceAccount: ServiceAccount = {
  projectId: process.env.FIREBASE_PROJECT_ID,
  clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
  privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
};

export function initializeFirebase() {
   if (!getApps().length) {
    try {
      return getSdks(initializeApp());
    } catch(e) {
        if (process.env.NODE_ENV === "production") {
            console.warn("Automatic initialization failed, falling back to service account", e);
        }
        return getSdks(initializeApp({credential: cert(serviceAccount)}));
    }
  }

  // If already initialized, return the SDKs with the already initialized App
  return getSdks(getApp());
}

export function getSdks(app: any) {
  return {
    app,
    auth: getAuth(app),
    firestore: getFirestore(app)
  };
}
