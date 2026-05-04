export type Gender = "male" | "female" | "other";
export type AppointmentStatus = "pending" | "scheduled" | "cancelled";
export type UserRole = "admin" | "patient";

export interface Patient {
  $id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  birthDate: string;
  gender: Gender;
  address: string;
  occupation?: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  primaryPhysician?: string;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  allergies?: string;
  currentMedication?: string;
  familyMedicalHistory?: string;
  pastMedicalHistory?: string;
  identificationType?: string;
  identificationNumber?: string;
  privacyConsent: boolean;
  $createdAt: string;
  $updatedAt: string;
}

export interface Doctor {
  $id: string;
  name: string;
  specialty: string;
  image: string;
  email?: string;
  phone?: string;
}

export interface Appointment {
  $id: string;
  patient: Patient;
  schedule: string;
  status: AppointmentStatus;
  primaryPhysician: string;
  reason: string;
  note?: string;
  userId: string;
  cancellationReason?: string;
  $createdAt: string;
  $updatedAt: string;
}

export interface MedicalRecord {
  $id: string;
  patientId: string;
  fileId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  description?: string;
  uploadedAt: string;
  $createdAt: string;
}

export interface AuditLog {
  $id: string;
  adminId: string;
  action: string;
  targetId?: string;
  targetType?: string;
  details?: string;
  $createdAt: string;
}

export interface AppointmentCounts {
  scheduledCount: number;
  pendingCount: number;
  cancelledCount: number;
  totalCount: number;
}

export interface CreatePatientParams {
  userId: string;
  name: string;
  email: string;
  phone: string;
  birthDate: Date;
  gender: Gender;
  address: string;
  occupation?: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  primaryPhysician?: string;
  insuranceProvider?: string;
  insurancePolicyNumber?: string;
  allergies?: string;
  currentMedication?: string;
  familyMedicalHistory?: string;
  pastMedicalHistory?: string;
  identificationType?: string;
  identificationNumber?: string;
  privacyConsent: boolean;
}

export interface CreateAppointmentParams {
  userId: string;
  patient: string;
  primaryPhysician: string;
  schedule: Date;
  reason: string;
  note?: string;
  status: AppointmentStatus;
}

export interface UpdateAppointmentParams {
  appointmentId: string;
  userId: string;
  appointment: {
    primaryPhysician?: string;
    schedule?: Date;
    status: AppointmentStatus;
    cancellationReason?: string;
  };
  type: "schedule" | "cancel";
}
