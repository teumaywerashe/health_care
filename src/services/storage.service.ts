"use server";

import { ID, Query } from "node-appwrite";
import {
  databases,
  storage,
  DATABASE_ID,
  MEDICAL_RECORD_COLLECTION_ID,
  STORAGE_BUCKET_ID,
} from "@/lib/appwrite.config";
import { parseStringify } from "@/lib/utils";
import { InputFile } from "node-appwrite/file";

export async function uploadMedicalFile(
  patientId: string,
  file: File,
  description?: string
) {
  try {
    // Upload file to Appwrite Storage
    const inputFile = InputFile.fromBuffer(
      Buffer.from(await file.arrayBuffer()),
      file.name
    );

    const uploadedFile = await storage.createFile(
      STORAGE_BUCKET_ID!,
      ID.unique(),
      inputFile
    );

    // Create medical record document
    const record = await databases.createDocument(
      DATABASE_ID!,
      MEDICAL_RECORD_COLLECTION_ID!,
      ID.unique(),
      {
        patientId,
        fileId: uploadedFile.$id,
        fileName: file.name,
        fileType: file.type,
        fileSize: file.size,
        description: description || "",
        uploadedAt: new Date().toISOString(),
      }
    );

    return parseStringify(record);
  } catch (error) {
    console.error("Error uploading medical file:", error);
    throw error;
  }
}

export async function getPatientMedicalRecords(patientId: string) {
  try {
    const records = await databases.listDocuments(
      DATABASE_ID!,
      MEDICAL_RECORD_COLLECTION_ID!,
      [Query.equal("patientId", [patientId]), Query.orderDesc("$createdAt")]
    );
    return parseStringify(records.documents);
  } catch (error) {
    console.error("Error fetching medical records:", error);
    throw error;
  }
}

export async function getFileDownloadUrl(fileId: string) {
  try {
    const result = storage.getFileDownload(STORAGE_BUCKET_ID!, fileId);
    return result.toString();
  } catch (error) {
    console.error("Error getting file download URL:", error);
    throw error;
  }
}

export async function getFileViewUrl(fileId: string) {
  try {
    const result = storage.getFileView(STORAGE_BUCKET_ID!, fileId);
    return result.toString();
  } catch (error) {
    console.error("Error getting file view URL:", error);
    throw error;
  }
}

export async function deleteMedicalRecord(recordId: string, fileId: string) {
  try {
    await storage.deleteFile(STORAGE_BUCKET_ID!, fileId);
    await databases.deleteDocument(
      DATABASE_ID!,
      MEDICAL_RECORD_COLLECTION_ID!,
      recordId
    );
    return { success: true };
  } catch (error) {
    console.error("Error deleting medical record:", error);
    throw error;
  }
}
