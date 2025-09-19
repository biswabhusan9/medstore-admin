import admin from "firebase-admin";
import { readFileSync } from "fs";

// Load the service account key JSON file
const serviceAccount = JSON.parse(
  readFileSync("./serviceAccountKey.json", "utf-8")
);

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

// Replace this email with the email of the user you want to make admin
const userEmail = "admin@medstore.com";

async function setAdminClaim() {
  try {
    const user = await admin.auth().getUserByEmail(userEmail);

    await admin.auth().setCustomUserClaims(user.uid, { admin: true });

    console.log(`✅ Successfully set admin claim for: ${user.email}`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Error setting admin claim:", error);
    process.exit(1);
  }
}

setAdminClaim();
