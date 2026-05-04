import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getAppointment } from "@/services/appointment.service";
import { Doctors } from "@/lib/constants";
import { formatDateTime } from "@/lib/utils";
import { CalendarCheck2 } from "lucide-react";

const SuccessPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ userId: string }>;
  searchParams: Promise<{ appointmentId: string }>;
}) => {
  const { userId } = await params;
  const { appointmentId } = await searchParams;

  const appointment = await getAppointment(appointmentId).catch(() => null);
  const doctor = Doctors.find((doc) => doc.name === appointment?.primaryPhysician);

  return (
    <div className="flex h-screen max-h-screen px-[5%]">
      <div className="success-img">
        <div className="flex items-center gap-2 mb-12">
          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="text-white font-bold text-xl">HealthCare</span>
        </div>

        <section className="flex flex-col items-center">
          <div className="flex items-center justify-center w-16 h-16 rounded-full bg-green-500/20 mb-6">
            <CalendarCheck2 className="h-8 w-8 text-green-500" />
          </div>
          <h2 className="header mb-6 max-w-[600px] text-center">
            Your <span className="text-green-500">appointment request</span> has
            been successfully submitted!
          </h2>
          <p className="text-dark-700 text-center">
            We&apos;ll be in touch shortly to confirm.
          </p>
        </section>

        {appointment && (
          <section className="request-details">
            <p className="text-dark-700">Requested appointment details:</p>
            <div className="flex items-center gap-3">
              <p className="whitespace-nowrap">Dr. {doctor?.name}</p>
              <span className="text-dark-600">—</span>
              <p className="text-dark-600">{doctor?.specialty}</p>
            </div>
            <div className="flex gap-2">
              <CalendarCheck2 className="h-4 w-4 text-green-500" />
              <p className="text-dark-700">{formatDateTime(appointment.schedule)}</p>
            </div>
          </section>
        )}

        <Button variant="outline" className="shad-primary-btn mt-8" asChild>
          <Link href={`/patients/${userId}/new-appointment`}>New Appointment</Link>
        </Button>

        <p className="copyright mt-10">© 2024 HealthCare Platform</p>
      </div>
    </div>
  );
};

export default SuccessPage;
