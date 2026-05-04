/**
 * Appwrite Database Setup Script
 * Run: npx ts-node scripts/setup-appwrite.ts
 *
 * This creates all required collections and attributes in Appwrite.
 */

import * as sdk from "node-appwrite";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(process.cwd(), ".env.local") });

const client = new sdk.Client()
  .setEndpoint(process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!)
  .setKey(process.env.APPWRITE_API_KEY!);

const databases = new sdk.Databases(client);
const storage = new sdk.Storage(client);

const DATABASE_ID = process.env.NEXT_PUBLIC_DATABASE_ID!;

async function createDatabase() {
  try {
    await databases.create(DATABASE_ID, "HealthCare Database");
    console.log("✅ Database created");
  } catch {
    console.log("ℹ️  Database already exists");
  }
}

async function createPatientCollection() {
  const COLLECTION_ID = process.env.NEXT_PUBLIC_PATIENT_COLLECTION_ID!;
  try {
    await databases.createCollection(DATABASE_ID, COLLECTION_ID, "Patients");

    const attrs = [
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "userId", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "name", 255, true),
      databases.createEmailAttribute(DATABASE_ID, COLLECTION_ID, "email", true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "phone", 50, true),
      databases.createDatetimeAttribute(DATABASE_ID, COLLECTION_ID, "birthDate", true),
      databases.createEnumAttribute(DATABASE_ID, COLLECTION_ID, "gender", ["male", "female", "other"], true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "address", 500, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "occupation", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "emergencyContactName", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "emergencyContactNumber", 50, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "primaryPhysician", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "insuranceProvider", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "insurancePolicyNumber", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "allergies", 1000, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "currentMedication", 1000, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "familyMedicalHistory", 2000, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "pastMedicalHistory", 2000, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "identificationType", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "identificationNumber", 255, false),
      databases.createBooleanAttribute(DATABASE_ID, COLLECTION_ID, "privacyConsent", true),
    ];

    await Promise.all(attrs);
    console.log("✅ Patient collection created");
  } catch {
    console.log("ℹ️  Patient collection already exists");
  }
}

async function createAppointmentCollection() {
  const COLLECTION_ID = process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!;
  try {
    await databases.createCollection(DATABASE_ID, COLLECTION_ID, "Appointments");

    const attrs = [
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "userId", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "patient", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "primaryPhysician", 255, true),
      databases.createDatetimeAttribute(DATABASE_ID, COLLECTION_ID, "schedule", true),
      databases.createEnumAttribute(DATABASE_ID, COLLECTION_ID, "status", ["pending", "scheduled", "cancelled"], true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "reason", 500, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "note", 500, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "cancellationReason", 500, false),
    ];

    await Promise.all(attrs);
    console.log("✅ Appointment collection created");
  } catch {
    console.log("ℹ️  Appointment collection already exists");
  }
}

async function createMedicalRecordCollection() {
  const COLLECTION_ID = process.env.NEXT_PUBLIC_MEDICAL_RECORD_COLLECTION_ID!;
  try {
    await databases.createCollection(DATABASE_ID, COLLECTION_ID, "Medical Records");

    const attrs = [
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "patientId", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "fileId", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "fileName", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "fileType", 100, true),
      databases.createIntegerAttribute(DATABASE_ID, COLLECTION_ID, "fileSize", true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "description", 500, false),
      databases.createDatetimeAttribute(DATABASE_ID, COLLECTION_ID, "uploadedAt", true),
    ];

    await Promise.all(attrs);
    console.log("✅ Medical Records collection created");
  } catch {
    console.log("ℹ️  Medical Records collection already exists");
  }
}

async function createAuditLogCollection() {
  const COLLECTION_ID = process.env.NEXT_PUBLIC_AUDIT_LOG_COLLECTION_ID!;
  try {
    await databases.createCollection(DATABASE_ID, COLLECTION_ID, "Audit Logs");

    const attrs = [
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "adminId", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "action", 255, true),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "targetId", 255, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "targetType", 100, false),
      databases.createStringAttribute(DATABASE_ID, COLLECTION_ID, "details", 1000, false),
    ];

    await Promise.all(attrs);
    console.log("✅ Audit Logs collection created");
  } catch {
    console.log("ℹ️  Audit Logs collection already exists");
  }
}

async function createStorageBucket() {
  const BUCKET_ID = process.env.NEXT_PUBLIC_STORAGE_BUCKET_ID!;
  try {
    await storage.createBucket(
      BUCKET_ID,
      "Medical Files",
      [sdk.Permission.read(sdk.Role.any()), sdk.Permission.write(sdk.Role.any())],
      false,
      undefined,
      10 * 1024 * 1024, // 10MB max
      ["application/pdf", "image/jpeg", "image/png", "image/webp"]
    );
    console.log("✅ Storage bucket created");
  } catch {
    console.log("ℹ️  Storage bucket already exists");
  }
}

async function main() {
  console.log("🚀 Setting up Appwrite...\n");
  await createDatabase();
  await createPatientCollection();
  await createAppointmentCollection();
  await createMedicalRecordCollection();
  await createAuditLogCollection();
  await createStorageBucket();
  console.log("\n✅ Appwrite setup complete!");
}

main().catch(console.error);
