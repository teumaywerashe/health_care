/**
 * Seed Script — inserts 5+ records into each Appwrite collection
 * Run: npx ts-node --skip-project scripts/seed.ts
 *
 * Requires a .env.local file with all NEXT_PUBLIC_* and APPWRITE_API_KEY vars.
 */

import * as sdk from "node-appwrite";
import { ID } from "node-appwrite";
import { config } from "dotenv";
import { resolve } from "path";

// Load .env.local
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

// ─── Seed Data ────────────────────────────────────────────────────────────────

const patientUserIds = [
  "user_001", "user_002", "user_003", "user_004", "user_005",
];

const patients = [
  {
    userId: patientUserIds[0],
    name: "Teumay Werashe",
    email: "teumay21@gmail.com",
    phone: "+251952731011",
    birthDate: "1990-03-15T00:00:00.000Z",
    gender: "female",
    address: "123 Maple St, Springfield, IL 62701",
    occupation: "Software Engineer",
    emergencyContactName: "Bob Johnson",
    emergencyContactNumber: "+1-555-0102",
    primaryPhysician: "John Green",
    insuranceProvider: "BlueCross BlueShield",
    insurancePolicyNumber: "BCB-100001",
    allergies: "Penicillin",
    currentMedication: "Lisinopril 10mg",
    familyMedicalHistory: "Father: hypertension; Mother: type 2 diabetes",
    pastMedicalHistory: "Appendectomy 2015",
    identificationType: "Driver's License",
    identificationNumber: "DL-IL-123456",
    privacyConsent: true,
  },
  {
    userId: patientUserIds[1],
    name: "Carlos Rivera",
    email: "carlos.rivera@example.com",
    phone: "+1-555-0201",
    birthDate: "1985-07-22T00:00:00.000Z",
    gender: "male",
    address: "456 Oak Ave, Austin, TX 78701",
    occupation: "Teacher",
    emergencyContactName: "Maria Rivera",
    emergencyContactNumber: "+1-555-0202",
    primaryPhysician: "David Livingston",
    insuranceProvider: "Aetna",
    insurancePolicyNumber: "AET-200002",
    allergies: "Sulfa drugs",
    currentMedication: "Atorvastatin 20mg",
    familyMedicalHistory: "Father: heart disease",
    pastMedicalHistory: "Fractured wrist 2018",
    identificationType: "Passport",
    identificationNumber: "PP-US-654321",
    privacyConsent: true,
  },
  {
    userId: patientUserIds[2],
    name: "Priya Patel",
    email: "priya.patel@example.com",
    phone: "+1-555-0301",
    birthDate: "1995-11-08T00:00:00.000Z",
    gender: "female",
    address: "789 Pine Rd, Seattle, WA 98101",
    occupation: "Nurse",
    emergencyContactName: "Raj Patel",
    emergencyContactNumber: "+1-555-0302",
    primaryPhysician: "Leila Cameron",
    insuranceProvider: "UnitedHealth",
    insurancePolicyNumber: "UHC-300003",
    allergies: "None",
    currentMedication: "None",
    familyMedicalHistory: "Mother: breast cancer",
    pastMedicalHistory: "None",
    identificationType: "National Identity Card",
    identificationNumber: "NIC-789012",
    privacyConsent: true,
  },
  {
    userId: patientUserIds[3],
    name: "James O'Brien",
    email: "james.obrien@example.com",
    phone: "+1-555-0401",
    birthDate: "1978-01-30T00:00:00.000Z",
    gender: "male",
    address: "321 Elm St, Boston, MA 02101",
    occupation: "Accountant",
    emergencyContactName: "Sarah O'Brien",
    emergencyContactNumber: "+1-555-0402",
    primaryPhysician: "Evan Peter",
    insuranceProvider: "Cigna",
    insurancePolicyNumber: "CGN-400004",
    allergies: "Aspirin, Ibuprofen",
    currentMedication: "Metformin 500mg, Omeprazole 20mg",
    familyMedicalHistory: "Father: Parkinson's disease",
    pastMedicalHistory: "Type 2 diabetes diagnosed 2010",
    identificationType: "Driver's License",
    identificationNumber: "DL-MA-987654",
    privacyConsent: true,
  },
  {
    userId: patientUserIds[4],
    name: "Fatima Al-Hassan",
    email: "fatima.alhassan@example.com",
    phone: "+1-555-0501",
    birthDate: "2000-06-14T00:00:00.000Z",
    gender: "female",
    address: "654 Birch Blvd, Miami, FL 33101",
    occupation: "Student",
    emergencyContactName: "Omar Al-Hassan",
    emergencyContactNumber: "+1-555-0502",
    primaryPhysician: "Jasmine Lee",
    insuranceProvider: "Humana",
    insurancePolicyNumber: "HUM-500005",
    allergies: "Latex",
    currentMedication: "Sertraline 50mg",
    familyMedicalHistory: "Mother: anxiety disorder",
    pastMedicalHistory: "None",
    identificationType: "Student ID Card",
    identificationNumber: "STU-FL-111222",
    privacyConsent: true,
  },
];

const doctors = [
  {
    name: "John Green",
    specialty: "General Physician",
    image: "/assets/images/dr-green.png",
    email: "john.green@clinic.com",
    phone: "+1-555-1001",
  },
  {
    name: "Leila Cameron",
    specialty: "Gynecologist",
    image: "/assets/images/dr-cameron.png",
    email: "leila.cameron@clinic.com",
    phone: "+1-555-1002",
  },
  {
    name: "David Livingston",
    specialty: "Cardiologist",
    image: "/assets/images/dr-livingston.png",
    email: "david.livingston@clinic.com",
    phone: "+1-555-1003",
  },
  {
    name: "Evan Peter",
    specialty: "Neurologist",
    image: "/assets/images/dr-peter.png",
    email: "evan.peter@clinic.com",
    phone: "+1-555-1004",
  },
  {
    name: "Jane Powell",
    specialty: "Dermatologist",
    image: "/assets/images/dr-powell.png",
    email: "jane.powell@clinic.com",
    phone: "+1-555-1005",
  },
  {
    name: "Alex Ramirez",
    specialty: "Orthopedic Surgeon",
    image: "/assets/images/dr-remirez.png",
    email: "alex.ramirez@clinic.com",
    phone: "+1-555-1006",
  },
];

const appointments = [
  {
    userId: patientUserIds[0],
    patient: "Alice Johnson",
    primaryPhysician: "John Green",
    schedule: "2026-05-10T09:00:00.000Z",
    status: "scheduled",
    reason: "Annual physical exam",
    note: "Patient requested morning slot",
  },
  {
    userId: patientUserIds[1],
    patient: "Carlos Rivera",
    primaryPhysician: "David Livingston",
    schedule: "2026-05-12T14:00:00.000Z",
    status: "pending",
    reason: "Chest pain follow-up",
    note: "EKG results pending",
  },
  {
    userId: patientUserIds[2],
    patient: "Priya Patel",
    primaryPhysician: "Leila Cameron",
    schedule: "2026-05-15T11:00:00.000Z",
    status: "scheduled",
    reason: "Routine gynecology checkup",
  },
  {
    userId: patientUserIds[3],
    patient: "James O'Brien",
    primaryPhysician: "Evan Peter",
    schedule: "2026-05-08T10:30:00.000Z",
    status: "cancelled",
    reason: "Migraine consultation",
    cancellationReason: "Patient rescheduled due to work conflict",
  },
  {
    userId: patientUserIds[4],
    patient: "Fatima Al-Hassan",
    primaryPhysician: "Jasmine Lee",
    schedule: "2026-05-20T15:00:00.000Z",
    status: "pending",
    reason: "Anxiety management follow-up",
    note: "First visit with this physician",
  },
];

const medicalRecords = [
  {
    patientId: patientUserIds[0],
    fileId: "file_001",
    fileName: "alice_bloodwork_2026.pdf",
    fileType: "application/pdf",
    fileSize: 204800,
    description: "Annual blood panel results",
    uploadedAt: "2026-04-01T08:00:00.000Z",
  },
  {
    patientId: patientUserIds[1],
    fileId: "file_002",
    fileName: "carlos_ekg_2026.pdf",
    fileType: "application/pdf",
    fileSize: 512000,
    description: "EKG report from cardiology visit",
    uploadedAt: "2026-04-10T09:30:00.000Z",
  },
  {
    patientId: patientUserIds[2],
    fileId: "file_003",
    fileName: "priya_mammogram_2026.png",
    fileType: "image/png",
    fileSize: 1048576,
    description: "Routine mammogram screening",
    uploadedAt: "2026-03-20T11:00:00.000Z",
  },
  {
    patientId: patientUserIds[3],
    fileId: "file_004",
    fileName: "james_mri_brain_2026.pdf",
    fileType: "application/pdf",
    fileSize: 2097152,
    description: "Brain MRI for migraine evaluation",
    uploadedAt: "2026-04-05T14:00:00.000Z",
  },
  {
    patientId: patientUserIds[4],
    fileId: "file_005",
    fileName: "fatima_psych_eval_2026.pdf",
    fileType: "application/pdf",
    fileSize: 307200,
    description: "Initial psychiatric evaluation",
    uploadedAt: "2026-04-15T16:00:00.000Z",
  },
];

const auditLogs = [
  {
    adminId: "admin_001",
    action: "VIEW_PATIENT",
    targetId: patientUserIds[0],
    targetType: "patient",
    details: "Admin viewed Alice Johnson's profile",
  },
  {
    adminId: "admin_001",
    action: "SCHEDULE_APPOINTMENT",
    targetId: "appt_001",
    targetType: "appointment",
    details: "Scheduled appointment for Carlos Rivera with Dr. Livingston",
  },
  {
    adminId: "admin_001",
    action: "CANCEL_APPOINTMENT",
    targetId: "appt_004",
    targetType: "appointment",
    details: "Cancelled James O'Brien appointment — patient request",
  },
  {
    adminId: "admin_002",
    action: "VIEW_MEDICAL_RECORD",
    targetId: "file_003",
    targetType: "medical_record",
    details: "Admin accessed Priya Patel's mammogram record",
  },
  {
    adminId: "admin_002",
    action: "LOGIN",
    targetType: "auth",
    details: "Admin login via passkey",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

async function seedCollection(
  collectionId: string,
  label: string,
  records: Record<string, unknown>[]
) {
  console.log(`\nSeeding ${label}...`);
  for (const record of records) {
    try {
      await databases.createDocument(DB, collectionId, ID.unique(), record);
      console.log(`  ✅ Inserted: ${JSON.stringify(record).slice(0, 60)}...`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`  ❌ Failed: ${msg}`);
    }
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("🌱 Starting seed...\n");

  await seedCollection(PATIENTS, "Patients", patients);
  await seedCollection(DOCTORS, "Doctors", doctors);
  await seedCollection(APPOINTMENTS, "Appointments", appointments);
  await seedCollection(MEDICAL_RECORDS, "Medical Records", medicalRecords);
  await seedCollection(AUDIT_LOGS, "Audit Logs", auditLogs);

  console.log("\n✅ Seed complete!");
}

main().catch(console.error);
