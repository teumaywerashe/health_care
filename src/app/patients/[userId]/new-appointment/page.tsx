import { getPatient } from "@/services/patient.service";
import AppointmentForm from "@/components/forms/AppointmentForm";
import { redirect } from "next/navigation";

const NewAppointmentPage = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}) => {
  const { userId } = await params;
  const patient = await getPatient(userId).catch(() => null);

  if (!patient) redirect(`/patients/${userId}/register`);

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[860px] flex-1 justify-between">
          <div className="flex items-center gap-2 mb-12">
            <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-white font-bold text-xl">HealthCare</span>
          </div>

          <AppointmentForm
            patientId={patient.$id}
            userId={userId}
            type="create"
          />

          <p className="copyright mt-10 py-12">© 2024 HealthCare Platform</p>
        </div>
      </section>

      <div className="side-img max-w-[390px] hidden md:flex bg-gradient-to-b from-green-900 to-green-700 items-center justify-center">
        <div className="text-center text-white p-8">
          <div className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">H</span>
          </div>
          <p className="text-green-200">Book your appointment</p>
        </div>
      </div>
    </div>
  );
};

export default NewAppointmentPage;
