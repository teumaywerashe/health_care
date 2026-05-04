"use server";

import { getUser } from "./patient.service";

function getTwilioClient() {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    return null;
  }
  // Lazy import to avoid module-level initialization errors
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const twilio = require("twilio");
  return twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

/**
 * Send an SMS notification to a user via Twilio.
 */
export async function sendSMSNotification(userId: string, content: string) {
  try {
    const twilioClient = getTwilioClient();
    if (!twilioClient) {
      console.warn("Twilio not configured, skipping SMS notification");
      return;
    }

    const user = await getUser(userId);
    if (!user?.phone) {
      console.warn(`No phone number for user ${userId}`);
      return;
    }

    const message = await twilioClient.messages.create({
      body: content,
      to: user.phone,
      from: process.env.TWILIO_PHONE_NUMBER!,
    });

    return message.sid;
  } catch (error) {
    console.error("Error sending SMS notification:", error);
    // Don't throw — notification failure shouldn't break the main flow
  }
}

export async function sendAppointmentConfirmation(
  userId: string,
  doctorName: string,
  appointmentDate: string
) {
  const message = `Hi! Your appointment with Dr. ${doctorName} has been confirmed for ${appointmentDate}. Please arrive 15 minutes early. - HealthCare Platform`;
  return sendSMSNotification(userId, message);
}

export async function sendAppointmentReminder(
  userId: string,
  doctorName: string,
  appointmentDate: string
) {
  const message = `Reminder: You have an appointment with Dr. ${doctorName} tomorrow at ${appointmentDate}. - HealthCare Platform`;
  return sendSMSNotification(userId, message);
}

export async function sendCancellationNotification(
  userId: string,
  reason: string
) {
  const message = `Your appointment has been cancelled. Reason: ${reason}. Please contact us to reschedule. - HealthCare Platform`;
  return sendSMSNotification(userId, message);
}
