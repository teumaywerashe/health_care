"use server";

import { ID, Query } from "node-appwrite";
import {
  databases,
  DATABASE_ID,
  APPOINTMENT_COLLECTION_ID,
} from "@/lib/appwrite.config";
import { parseStringify } from "@/lib/utils";
import {
  Appointment,
  AppointmentCounts,
  CreateAppointmentParams,
  UpdateAppointmentParams,
} from "@/types";
import { sendSMSNotification } from "./notification.service";
import { createAuditLog } from "./audit.service";

export async function createAppointment(params: CreateAppointmentParams) {
  try {
    // Check for double booking
    const existing = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [
        Query.equal("primaryPhysician", [params.primaryPhysician]),
        Query.equal("schedule", [params.schedule.toISOString()]),
        Query.notEqual("status", ["cancelled"]),
      ]
    );

    if (existing.total > 0) {
      throw new Error(
        "This time slot is already booked. Please choose another time."
      );
    }

    const newAppointment = await databases.createDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      ID.unique(),
      {
        ...params,
        schedule: params.schedule.toISOString(),
      }
    );

    return parseStringify(newAppointment);
  } catch (error) {
    console.error("Error creating appointment:", error);
    throw error;
  }
}

export async function getAppointment(appointmentId: string) {
  try {
    const appointment = await databases.getDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      appointmentId
    );
    return parseStringify(appointment);
  } catch (error) {
    console.error("Error fetching appointment:", error);
    throw error;
  }
}

export async function getRecentAppointments(
  page = 1,
  limit = 10,
  status?: string,
  search?: string
) {
  try {
    const queries: string[] = [
      Query.orderDesc("$createdAt"),
      Query.limit(limit),
      Query.offset((page - 1) * limit),
    ];

    if (status && status !== "all") {
      queries.push(Query.equal("status", [status]));
    }

    const appointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      queries
    );

    // Calculate counts
    const allAppointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [Query.limit(1000)]
    );

    const counts = allAppointments.documents.reduce(
      (acc, doc) => {
        const appt = doc as unknown as Appointment;
        acc.totalCount++;
        if (appt.status === "scheduled") acc.scheduledCount++;
        if (appt.status === "pending") acc.pendingCount++;
        if (appt.status === "cancelled") acc.cancelledCount++;
        return acc;
      },
      {
        scheduledCount: 0,
        pendingCount: 0,
        cancelledCount: 0,
        totalCount: 0,
      } as AppointmentCounts
    );

    return parseStringify({
      documents: appointments.documents,
      total: appointments.total,
      counts,
    });
  } catch (error) {
    console.error("Error fetching appointments:", error);
    throw error;
  }
}

export async function getPatientAppointments(userId: string) {
  try {
    const appointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [Query.equal("userId", [userId]), Query.orderDesc("$createdAt")]
    );
    return parseStringify(appointments.documents);
  } catch (error) {
    console.error("Error fetching patient appointments:", error);
    throw error;
  }
}

export async function updateAppointment({
  appointmentId,
  userId,
  appointment,
  type,
}: UpdateAppointmentParams) {
  try {
    const updatedAppointment = await databases.updateDocument(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      appointmentId,
      {
        ...appointment,
        schedule: appointment.schedule
          ? appointment.schedule.toISOString()
          : undefined,
      }
    );

    if (!updatedAppointment) throw new Error("Failed to update appointment");

    // Send SMS notification
    const smsMessage =
      type === "schedule"
        ? `Your appointment has been scheduled for ${appointment.schedule?.toLocaleDateString()}.`
        : `Your appointment has been cancelled. Reason: ${appointment.cancellationReason}`;

    await sendSMSNotification(userId, smsMessage);

    // Create audit log
    await createAuditLog({
      adminId: "system",
      action: type === "schedule" ? "APPOINTMENT_SCHEDULED" : "APPOINTMENT_CANCELLED",
      targetId: appointmentId,
      targetType: "appointment",
      details: `Appointment ${type === "schedule" ? "scheduled" : "cancelled"} for user ${userId}`,
    });

    return parseStringify(updatedAppointment);
  } catch (error) {
    console.error("Error updating appointment:", error);
    throw error;
  }
}

export async function getDailyBookings() {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const appointments = await databases.listDocuments(
      DATABASE_ID!,
      APPOINTMENT_COLLECTION_ID!,
      [
        Query.greaterThanEqual("$createdAt", today.toISOString()),
        Query.lessThan("$createdAt", tomorrow.toISOString()),
      ]
    );

    return appointments.total;
  } catch (error) {
    console.error("Error fetching daily bookings:", error);
    return 0;
  }
}
