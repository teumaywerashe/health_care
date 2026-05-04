import Link from "next/link";
import { notFound } from "next/navigation";
import { getPatientById } from "@/services/patient.service";
import { getPatientMedicalRecords } from "@/services/storage.service";
import { getPatientAppointments } from "@/services/appointment.service";
import MedicalRecords from "@/components/MedicalRecords";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatDateTime, getStatusColor } from "@/lib/utils";
import { MedicalRecord, Appointment } from "@/types";
import { User, Calendar, FileText } from "lucide-react";

const PatientDetailPage = async ({
  params,
}: {
  params: Promise<{ patientId: string }>;
}) => {
  const { patientId } = await params;
  const [patient, records, appointments] = await Promise.all([
    getPatientById(patientId).catch(() => null),
    getPatientMedicalRecords(patientId).catch(() => []),
    getPatientAppointments(patientId).catch(() => []),
  ]);

  if (!patient) notFound();

  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-8 px-4 py-8">
      <header className="admin-header">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="text-white font-bold text-xl">HealthCare</span>
        </Link>
        <Link
          href="/admin/patients"
          className="text-green-500 hover:underline text-sm"
        >
          ← Back to Patients
        </Link>
      </header>

      {/* Patient Info */}
      <section className="rounded-lg border border-dark-500 bg-dark-400 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-full bg-green-500/20 flex items-center justify-center">
            <User className="h-6 w-6 text-green-500" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">{patient.name}</h1>
            <p className="text-dark-600">{patient.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-dark-500">
          {[
            { label: "Phone", value: patient.phone },
            { label: "Gender", value: patient.gender, capitalize: true },
            { label: "Date of Birth", value: formatDate(patient.birthDate) },
            { label: "Address", value: patient.address },
            { label: "Occupation", value: patient.occupation || "—" },
            { label: "Insurance", value: patient.insuranceProvider || "—" },
            { label: "Primary Physician", value: patient.primaryPhysician || "—" },
            { label: "Emergency Contact", value: patient.emergencyContactName },
          ].map(({ label, value, capitalize }) => (
            <div key={label}>
              <p className="text-xs text-dark-600 mb-1">{label}</p>
              <p className={`text-sm text-white ${capitalize ? "capitalize" : ""}`}>
                {value}
              </p>
            </div>
          ))}
        </div>

        {(patient.allergies || patient.currentMedication || patient.pastMedicalHistory) && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-dark-500">
            {patient.allergies && (
              <div>
                <p className="text-xs text-dark-600 mb-1">Allergies</p>
                <p className="text-sm text-white">{patient.allergies}</p>
              </div>
            )}
            {patient.currentMedication && (
              <div>
                <p className="text-xs text-dark-600 mb-1">Current Medication</p>
                <p className="text-sm text-white">{patient.currentMedication}</p>
              </div>
            )}
            {patient.pastMedicalHistory && (
              <div>
                <p className="text-xs text-dark-600 mb-1">Past Medical History</p>
                <p className="text-sm text-white">{patient.pastMedicalHistory}</p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Appointments */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-green-500" />
          <h2 className="sub-header">Appointments ({appointments.length})</h2>
        </div>
        {appointments.length === 0 ? (
          <p className="text-dark-600 text-sm">No appointments yet</p>
        ) : (
          <div className="space-y-2">
            {(appointments as Appointment[]).map((appt) => (
              <div
                key={appt.$id}
                className="flex items-center justify-between p-3 rounded-lg border border-dark-500 bg-dark-400"
              >
                <div>
                  <p className="text-sm font-medium">Dr. {appt.primaryPhysician}</p>
                  <p className="text-xs text-dark-600">{formatDateTime(appt.schedule)}</p>
                  {appt.reason && (
                    <p className="text-xs text-dark-600 mt-1">{appt.reason}</p>
                  )}
                </div>
                <Badge className={`${getStatusColor(appt.status)} text-white capitalize`}>
                  {appt.status}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Medical Records */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-green-500" />
          <h2 className="sub-header">Medical Records</h2>
        </div>
        <MedicalRecords
          patientId={patientId}
          initialRecords={records as MedicalRecord[]}
        />
      </section>
    </div>
  );
};

export default PatientDetailPage;
