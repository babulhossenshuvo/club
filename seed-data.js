const admin = require("firebase-admin");
const serviceAccount = require("./serviceAccountKey.json");

// Initialize Admin SDK
if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
    });
}

const db = admin.firestore();

const SEED_EVENTS = [
    {
        title: "Startup Weekend 2024",
        description: "A 54-hour event where developers, designers, and non-technical people come together to pitch an idea and launch a startup.",
        date: "2024-02-15",
        time: "10:00 AM",
        location: "DIU Auditorium",
        type: "Workshop",
        status: "Open",
        createdAt: new Date()
    },
    {
        title: "Founder's Talk: Scaling Up",
        description: "Join us for an exclusive session with the CEO of Pathao.",
        date: "2024-02-20",
        time: "3:00 PM",
        location: "Seminar Hall 2",
        type: "Seminar",
        status: "Open",
        createdAt: new Date()
    }
];

const SEED_BUSINESSES = [
    {
        name: "TechStart Solutions",
        tagline: "Building the future of ed-tech.",
        category: "Technology",
        description: "An ed-tech platform focusing on rural education.",
        stage: "Revenue",
        teamSize: 5,
        status: "active",
        founderId: "mock_founder_1",
        founderName: "John Doe",
        createdAt: new Date()
    },
    {
        name: "GreenEarth Agro",
        tagline: "Sustainable farming solutions.",
        category: "Agriculture",
        description: "IoT based farming assistance.",
        stage: "MVP",
        teamSize: 2,
        status: "pending", // For admin approval
        founderId: "mock_founder_2",
        founderName: "Sarah Khan",
        createdAt: new Date()
    }
];

async function seedDatabase() {
    try {
        console.log("🌱 Seeding Events...");
        for (const event of SEED_EVENTS) {
            await db.collection("events").add(event);
        }
        console.log("✅ Events seeded.");

        console.log("🌱 Seeding Businesses...");
        for (const biz of SEED_BUSINESSES) {
            await db.collection("businesses").add(biz);
        }
        console.log("✅ Businesses seeded.");

        console.log("🌱 Seeding Users (Mock)...");
        // Create a few mock users for the table
        const mockUsers = [
            { uid: "mock_1", fullName: "Jane Smith", email: "jane@diu.edu.bd", studentId: "221-15-001", department: "BBA", role: "member", status: "active" },
            { uid: "mock_2", fullName: "Alice Johnson", email: "alice@diu.edu.bd", studentId: "221-15-002", department: "EEE", role: "board", status: "active" }
        ];

        for (const user of mockUsers) {
            await db.collection("users").doc(user.uid).set({
                ...user,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
            });
        }
        console.log("✅ Mock Users seeded.");

        console.log("\n🎉 Database populated successfully!");
    } catch (error) {
        console.error("❌ Error seeding database:", error);
    }
}

seedDatabase();
