import { z } from "zod";

export const PatientFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number is too long"),
});

export const RegisterFormSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number is too long"),
  birthDate: z.date().refine((d) => d instanceof Date, "Date of birth is required"),
  gender: z.enum(["male", "female", "other"] as const, {
    error: "Please select a gender",
  }),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address is too long"),
  occupation: z.string().optional(),
  emergencyContactName: z
    .string()
    .min(2, "Emergency contact name is required"),
  emergencyContactNumber: z
    .string()
    .min(10, "Emergency contact number is required"),
  primaryPhysician: z.string().optional(),
  insuranceProvider: z.string().optional(),
  insurancePolicyNumber: z.string().optional(),
  allergies: z.string().optional(),
  currentMedication: z.string().optional(),
  familyMedicalHistory: z.string().optional(),
  pastMedicalHistory: z.string().optional(),
  identificationType: z.string().optional(),
  identificationNumber: z.string().optional(),
  privacyConsent: z
    .boolean()
    .refine((val) => val === true, "You must consent to privacy policy"),
});

export const AppointmentFormSchema = z.object({
  primaryPhysician: z.string().min(1, "Please select a doctor"),
  schedule: z.date().refine((d) => d instanceof Date, "Please select a date and time"),
  reason: z
    .string()
    .min(2, "Reason must be at least 2 characters")
    .max(500, "Reason is too long"),
  note: z.string().optional(),
  cancellationReason: z.string().optional(),
});

export const CreateAppointmentSchema = AppointmentFormSchema;

export const ScheduleAppointmentSchema = AppointmentFormSchema;

export const CancelAppointmentSchema = AppointmentFormSchema.extend({
  cancellationReason: z
    .string()
    .min(2, "Cancellation reason is required")
    .max(500),
});

export const AdminLoginSchema = z.object({
  passkey: z.string().min(1, "Passkey is required"),
});

export type PatientFormValues = z.infer<typeof PatientFormSchema>;
export type RegisterFormValues = z.infer<typeof RegisterFormSchema>;
export type AppointmentFormValues = z.infer<typeof AppointmentFormSchema>;
export type AdminLoginValues = z.infer<typeof AdminLoginSchema>;
