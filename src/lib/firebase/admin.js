import "server-only"; // Ensure this runs only on the server
import { initializeApp, getApps, cert } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

// TODO: 
// 1. Go to Firebase Console -> Project Settings -> Service Accounts
// 2. Click "Generate new private key"
// 3. Save the JSON file as `serviceAccountKey.json` in the root of your project
// 4. Add `serviceAccountKey.json` to your .gitignore to prevent committing it
// 
// IMPORTANT: For Vercel/Production deployment, you should store these values in 
// environment variables instead of a file.

let adminApp;

try {
    // Check if we are in a production environment or have the file
    if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
        const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);

        if (!getApps().length) {
            adminApp = initializeApp({
                credential: cert(serviceAccount),
            });
        }
    } else {
        // Development fallback - tries to find the file
        // Note: You need to manually add this file or set up the env var
        console.warn("Firebase Admin SDK: Service Account Key not found. Admin features may not work locally without setup.");
    }
} catch (error) {
    console.error("Firebase Admin SDK Initialization Error:", error);
}

// Export admin services if initialized, otherwise undefined/null
export const adminAuth = adminApp ? getAuth(adminApp) : null;
export const adminDb = adminApp ? getFirestore(adminApp) : null;
