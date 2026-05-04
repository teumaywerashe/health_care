/**
 * Reset Script — deletes all collections and recreates them with attributes
 * Run: npm run reset:appwrite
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

const DB = process.env.NEXT_PUBLIC_DATABASE_ID!;
const PATIENTS = process.env.NEXT_PUBLIC_PATIENT_COLLECTION_ID!;
const APPOINTMENTS = process.env.NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID!;
const DOCTORS = process.env.NEXT_PUBLIC_DOCTOR_COLLECTION_ID!;
const AUDIT_LOGS = process.env.NEXT_PUBLIC_AUDIT_LOG_COLLECTION_ID!;
const MEDICAL_RECORDS = process.env.NEXT_PUBLIC_MEDICAL_RECORD_COLLECTION_ID!;

async function deleteCollection(id: string, label: string) {
  try {
    await databases.deleteCollection(DB, id);
    console.log(`🗑️  Deleted: ${label}`);
  } catch {
    console.log(`⚠️  Could not delete ${label} (may not exist)`);
  }
}

async function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

async function seq(fns: (() => Promise<unknown>)[]) {
  for (const fn of fns) await fn();
}

async function createPatients() {
  await databases.createCollection(DB, PATIENTS, "Patients");
  await seq([
    () => databases.createStringAttribute(DB, PATIENTS, "userId", 255, true),
    () => databases.createStringAttribute(DB, PATIENTS, "name", 255, true),
    () => databases.createEmailAttribute(DB, PATIENTS, "email", true),
    () => databases.createStringAttribute(DB, PATIENTS, "phone", 50, true),
    () => databases.createDatetimeAttribute(DB, PATIENTS, "birthDate", true),
    () => databases.createEnumAttribute(DB, PATIENTS, "gender", ["male", "female", "other"], true),
    () => databases.createStringAttribute(DB, PATIENTS, "address", 500, true),
    () => databases.createStringAttribute(DB, PATIENTS, "occupation", 255, false),
    () => databases.createStringAttribute(DB, PATIENTS, "emergencyContactName", 255, true),
    () => databases.createStringAttribute(DB, PATIENTS, "emergencyContactNumber", 50, true),
    () => databases.createStringAttribute(DB, PATIENTS, "primaryPhysician", 255, false),
    () => databases.createStringAttribute(DB, PATIENTS, "insuranceProvider", 255, false),
    () => databases.createStringAttribute(DB, PATIENTS, "insurancePolicyNumber", 255, false),
    () => databases.createStringAttribute(DB, PATIENTS, "allergies", 1000, false),
    () => databases.createStringAttribute(DB, PATIENTS, "currentMedication", 1000, false),
    () => databases.createStringAttribute(DB, PATIENTS, "familyMedicalHistory", 2000, false),
    () => databases.createStringAttribute(DB, PATIENTS, "pastMedicalHistory", 2000, false),
    () => databases.createStringAttribute(DB, PATIENTS, "identificationType", 255, false),
    () => databases.createStringAttribute(DB, PATIENTS, "identificationNumber", 255, false),
    () => databases.createBooleanAttribute(DB, PATIENTS, "privacyConsent", true),
  ]);
  console.log("✅ Patients collection ready");
}

async function createDoctors() {
  await databases.createCollection(DB, DOCTORS, "Doctors");
  await seq([
    () => databases.createStringAttribute(DB, DOCTORS, "name", 255, true),
    () => databases.createStringAttribute(DB, DOCTORS, "specialty", 255, true),
    () => databases.createStringAttribute(DB, DOCTORS, "image", 500, true),
    () => databases.createStringAttribute(DB, DOCTORS, "email", 255, false),
    () => databases.createStringAttribute(DB, DOCTORS, "phone", 50, false),
  ]);
  console.log("✅ Doctors collection ready");
}

async function createAppointments() {
  await databases.createCollection(DB, APPOINTMENTS, "Appointments");
  await seq([
    () => databases.createStringAttribute(DB, APPOINTMENTS, "userId", 255, true),
    () => databases.createStringAttribute(DB, APPOINTMENTS, "patient", 255, true),
    () => databases.createStringAttribute(DB, APPOINTMENTS, "primaryPhysician", 255, true),
    () => databases.createDatetimeAttribute(DB, APPOINTMENTS, "schedule", true),
    () => databases.createEnumAttribute(DB, APPOINTMENTS, "status", ["pending", "scheduled", "cancelled"], true),
    () => databases.createStringAttribute(DB, APPOINTMENTS, "reason", 500, true),
    () => databases.createStringAttribute(DB, APPOINTMENTS, "note", 500, false),
    () => databases.createStringAttribute(DB, APPOINTMENTS, "cancellationReason", 500, false),
  ]);
  console.log("✅ Appointments collection ready");
}

async function createMedicalRecords() {
  await databases.createCollection(DB, MEDICAL_RECORDS, "Medical Records");
  await seq([
    () => databases.createStringAttribute(DB, MEDICAL_RECORDS, "patientId", 255, true),
    () => databases.createStringAttribute(DB, MEDICAL_RECORDS, "fileId", 255, true),
    () => databases.createStringAttribute(DB, MEDICAL_RECORDS, "fileName", 255, true),
    () => databases.createStringAttribute(DB, MEDICAL_RECORDS, "fileType", 100, true),
    () => databases.createIntegerAttribute(DB, MEDICAL_RECORDS, "fileSize", true),
    () => databases.createStringAttribute(DB, MEDICAL_RECORDS, "description", 500, false),
    () => databases.createDatetimeAttribute(DB, MEDICAL_RECORDS, "uploadedAt", true),
  ]);
  console.log("✅ Medical Records collection ready");
}

async function createAuditLogs() {
  await databases.createCollection(DB, AUDIT_LOGS, "Audit Logs");
  await seq([
    () => databases.createStringAttribute(DB, AUDIT_LOGS, "adminId", 255, true),
    () => databases.createStringAttribute(DB, AUDIT_LOGS, "action", 255, true),
    () => databases.createStringAttribute(DB, AUDIT_LOGS, "targetId", 255, false),
    () => databases.createStringAttribute(DB, AUDIT_LOGS, "targetType", 100, false),
    () => databases.createStringAttribute(DB, AUDIT_LOGS, "details", 1000, false),
  ]);
  console.log("✅ Audit Logs collection ready");
}

async function main() {
  console.log("🗑️  Deleting existing collections...\n");

  // Use a Set to avoid deleting the same collection twice (your env has duplicates)
  const seen = new Set<string>();
  const collections = [
    [PATIENTS, "Patients"],
    [DOCTORS, "Doctors"],
    [APPOINTMENTS, "Appointments"],
    [MEDICAL_RECORDS, "Medical Records"],
    [AUDIT_LOGS, "Audit Logs"],
  ] as const;

  for (const [id, label] of collections) {
    if (!seen.has(id)) {
      await deleteCollection(id, label);
      seen.add(id);
    } else {
      console.log(`⏭️  Skipping duplicate collection ID for ${label}`);
    }
  }

  console.log("\n⏳ Waiting for deletions to propagate...");
  await wait(3000);

  console.log("\n🔨 Recreating collections with attributes...\n");
  await createPatients();
  await createDoctors();

  // Only create Appointments if it has a different ID from Patients
  if (APPOINTMENTS !== PATIENTS) {
    await createAppointments();
  } else {
    console.log("⚠️  APPOINTMENTS shares ID with PATIENTS — fix your .env.local");
  }

  await createMedicalRecords();

  // Only create Audit Logs if it has a different ID from Patients
  if (AUDIT_LOGS !== PATIENTS) {
    await createAuditLogs();
  } else {
    console.log("⚠️  AUDIT_LOGS shares ID with PATIENTS — fix your .env.local");
  }

  console.log("\n✅ Reset complete! Now run: npm run seed");
}

main().catch(console.error);
