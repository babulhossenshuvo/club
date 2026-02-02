const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Admin SDK
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();
const auth = admin.auth();

const TARGET_EMAIL = "hossen22204111025@diu.edu.bd";
const DEFAULT_PASSWORD = "Password@123"; // Temporary password if creating

async function makeAdmin() {
    try {
        console.log(`🔍 Checking for user: ${TARGET_EMAIL}...`);

        let userRecord;
        try {
            userRecord = await auth.getUserByEmail(TARGET_EMAIL);
            console.log("✅ User found:", userRecord.uid);
        } catch (error) {
            if (error.code === 'auth/user-not-found') {
                console.log("⚠️ User not found. Creating new admin user...");
                userRecord = await auth.createUser({
                    email: TARGET_EMAIL,
                    password: DEFAULT_PASSWORD,
                    emailVerified: true,
                    displayName: "Admin Babul Hossen"
                });
                console.log("✅ User created:", userRecord.uid);
                console.log("🔑 Default Password:", DEFAULT_PASSWORD);
            } else {
                throw error;
            }
        }

        // Set Custom Claims
        console.log("⚙️ Setting 'admin' custom claim...");
        await auth.setCustomUserClaims(userRecord.uid, { admin: true });

        // Ensure Firestore Document Exists
        console.log("📝 Updating Firestore 'users' collection...");
        await db.collection("users").doc(userRecord.uid).set({
            uid: userRecord.uid,
            email: TARGET_EMAIL,
            fullName: userRecord.displayName || "Admin User",
            role: "admin", // Explicitly store 'admin' role in DB too
            status: "active",
            createdAt: admin.firestore.FieldValue.serverTimestamp(),
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
        }, { merge: true });

        console.log(`\n🎉 SUCCESS! ${TARGET_EMAIL} is now an ADMIN.`);
        console.log("You can now login and access /admin routes.");

    } catch (error) {
        console.error("❌ Error:", error);
    }
}

makeAdmin();
