"use server";

import { ID, Query } from "node-appwrite";
import {
  databases,
  users,
  DATABASE_ID,
  PATIENT_COLLECTION_ID,
} from "@/lib/appwrite.config";
import { parseStringify } from "@/lib/utils";
import { CreatePatientParams } from "@/types";

async function withRetry<T>(fn: () => Promise<T>, retries = 3, delayMs = 500): Promise<T> {
  for (let i = 0; i < retries; i++) {
    try {
      return await fn();
    } catch (err: unknown) {
      const isTimeout =
        err instanceof TypeError &&
        err.message === "fetch failed" &&
        (err.cause as { code?: string })?.code === "ETIMEDOUT";
      if (isTimeout && i < retries - 1) {
        await new Promise((r) => setTimeout(r, delayMs * (i + 1)));
        continue;
      }
      throw err;
    }
  }
  throw new Error("Max retries exceeded");
}

/**
 * Create or retrieve an Appwrite user account, then create a patient record.
 */
export async function createUser(email: string, phone: string, name: string) {
  try {
    const newUser = await withRetry(() =>
      users.create(ID.unique(), email, phone, undefined, name)
    );
    return parseStringify(newUser);
  } catch (error: unknown) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      (error as { code: number }).code === 409
    ) {
      const existingUser = await users.list([Query.equal("email", [email])]);
      return parseStringify(existingUser.users[0]);
    }
    console.error("Error creating user:", error);
    throw new Error("Failed to create user. Please try again.");
  }
}

export async function getUser(userId: string) {
  try {
    const user = await users.get(userId);
    return parseStringify(user);
  } catch (error) {
    console.error("Error fetching user:", error);
    throw error;
  }
}

export async function registerPatient(params: CreatePatientParams) {
  try {
    const newPatient = await databases.createDocument(
      DATABASE_ID!,
      PATIENT_COLLECTION_ID!,
      ID.unique(),
      {
        ...params,
        birthDate: params.birthDate.toISOString(),
      }
    );
    return parseStringify(newPatient);
  } catch (error) {
    console.error("Error registering patient:", error);
    throw error;
  }
}

export async function getPatient(userId: string) {
  try {
    const patients = await databases.listDocuments(
      DATABASE_ID!,
      PATIENT_COLLECTION_ID!,
      [Query.equal("userId", [userId])]
    );
    return parseStringify(patients.documents[0]);
  } catch (error) {
    console.error("Error fetching patient:", error);
    throw error;
  }
}

export async function getAllPatients(
  page = 1,
  limit = 10,
  search?: string
) {
  try {
    const queries: string[] = [
      Query.orderDesc("$createdAt"),
      Query.limit(limit),
      Query.offset((page - 1) * limit),
    ];

    if (search) {
      queries.push(Query.search("name", search));
    }

    const patients = await databases.listDocuments(
      DATABASE_ID!,
      PATIENT_COLLECTION_ID!,
      queries
    );

    return parseStringify({
      documents: patients.documents,
      total: patients.total,
    });
  } catch (error) {
    console.error("Error fetching all patients:", error);
    throw error;
  }
}

export async function getPatientById(patientId: string) {
  try {
    const patient = await databases.getDocument(
      DATABASE_ID!,
      PATIENT_COLLECTION_ID!,
      patientId
    );
    return parseStringify(patient);
  } catch (error) {
    console.error("Error fetching patient by ID:", error);
    throw error;
  }
}
