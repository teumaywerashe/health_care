import * as sdk from "node-appwrite";

// Environment variable validation
const requiredEnvVars = {
  endpoint: process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID!,
  apiKey: process.env.APPWRITE_API_KEY!,
};

export const {
  NEXT_PUBLIC_DATABASE_ID: DATABASE_ID,
  NEXT_PUBLIC_PATIENT_COLLECTION_ID: PATIENT_COLLECTION_ID,
  NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID: APPOINTMENT_COLLECTION_ID,
  NEXT_PUBLIC_DOCTOR_COLLECTION_ID: DOCTOR_COLLECTION_ID,
  NEXT_PUBLIC_AUDIT_LOG_COLLECTION_ID: AUDIT_LOG_COLLECTION_ID,
  NEXT_PUBLIC_MEDICAL_RECORD_COLLECTION_ID: MEDICAL_RECORD_COLLECTION_ID,
  NEXT_PUBLIC_STORAGE_BUCKET_ID: STORAGE_BUCKET_ID,
} = process.env;

// Server-side Appwrite client (with API key)
const client = new sdk.Client();
client
  .setEndpoint(requiredEnvVars.endpoint)
  .setProject(requiredEnvVars.projectId)
  .setKey(requiredEnvVars.apiKey);

export const databases = new sdk.Databases(client);
export const storage = new sdk.Storage(client);
export const users = new sdk.Users(client);
export const messaging = new sdk.Messaging(client);

export { client };
