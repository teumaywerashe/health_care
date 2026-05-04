"use server";

import { ID, Query } from "node-appwrite";
import {
  databases,
  DATABASE_ID,
  AUDIT_LOG_COLLECTION_ID,
} from "@/lib/appwrite.config";
import { parseStringify } from "@/lib/utils";
import { AuditLog } from "@/types";

interface CreateAuditLogParams {
  adminId: string;
  action: string;
  targetId?: string;
  targetType?: string;
  details?: string;
}

export async function createAuditLog(params: CreateAuditLogParams) {
  try {
    if (!AUDIT_LOG_COLLECTION_ID) return;

    const log = await databases.createDocument(
      DATABASE_ID!,
      AUDIT_LOG_COLLECTION_ID,
      ID.unique(),
      params
    );
    return parseStringify(log);
  } catch (error) {
    // Audit log failure should not break main flow
    console.error("Error creating audit log:", error);
  }
}

export async function getAuditLogs(page = 1, limit = 20) {
  try {
    const logs = await databases.listDocuments(
      DATABASE_ID!,
      AUDIT_LOG_COLLECTION_ID!,
      [
        Query.orderDesc("$createdAt"),
        Query.limit(limit),
        Query.offset((page - 1) * limit),
      ]
    );
    return parseStringify({ documents: logs.documents as unknown as AuditLog[], total: logs.total });
  } catch (error) {
    console.error("Error fetching audit logs:", error);
    return { documents: [], total: 0 };
  }
}
