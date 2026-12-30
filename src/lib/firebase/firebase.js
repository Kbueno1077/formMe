import { browser } from '$app/environment';
import { env } from '$env/dynamic/public';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const { PUBLIC_FIREBASE_API_KEY: apiKey, PUBLIC_FIREBASE_PROJECT_ID: projectId } = env;
const firebaseApp =
	apiKey && projectId
		? initializeApp({
				apiKey,
				projectId,
				authDomain: env.PUBLIC_FIREBASE_AUTH_DOMAIN,
				storageBucket: env.PUBLIC_FIREBASE_STORAGE_BUCKET,
				messagingSenderId: env.PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
				appId: env.PUBLIC_FIREBASE_APP_ID,
				measurementId: env.PUBLIC_FIREBASE_MEASUREMENT_ID
			})
		: null;

export const db = firebaseApp ? getFirestore(firebaseApp) : null;
export const auth = firebaseApp ? getAuth(firebaseApp) : null;

/** @type {import('firebase/analytics').Analytics | undefined} */
export let analytics;
if (browser && firebaseApp && env.PUBLIC_FIREBASE_APP_ID) {
	void isSupported()
		.then((supported) => {
			if (supported) analytics = getAnalytics(firebaseApp);
		})
		.catch((error) => console.warn('Could not initialize Firebase Analytics:', error));
}
