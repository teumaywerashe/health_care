import Link from "next/link";
import { getRecentAppointments } from "@/services/appointment.service";
import { getAllPatients } from "@/services/patient.service";
import { getDailyBookings } from "@/services/appointment.service";
import AdminDashboard from "@/components/admin/AdminDashboard";



const AdminPage = async ({
  searchParams,
}: {
  searchParams: { page?: string; status?: string; search?: string };
}) => {
  const page = Number(searchParams.page) || 1;
  const status = searchParams.status || "all";

  const [appointmentsData, patientsData, dailyBookings] = await Promise.all([
    getRecentAppointments(page, 10, status).catch(() => ({
      documents: [],
      total: 0,
      counts: {
        scheduledCount: 0,
        pendingCount: 0,
        cancelledCount: 0,
        totalCount: 0,
      },
    })),
    getAllPatients(1, 1000).catch(() => ({ documents: [], total: 0 })),
    getDailyBookings().catch(() => 0),
  ]);

  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-14 px-4 py-8">
      {/* Header */}
      <header className="admin-header">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="text-white font-bold text-xl">HealthCare</span>
        </Link>
        <p className="text-16-semibold text-dark-700">Admin Dashboard</p>
      </header>

      <main className="admin-main">
        <section className="w-full space-y-4">
          <h1 className="header">Welcome 👋</h1>
          <p className="text-dark-700">
            Start the day with managing new appointments
          </p>
        </section>

        <AdminDashboard
          appointments={appointmentsData.documents as never}
          totalAppointments={appointmentsData.total}
          counts={appointmentsData.counts}
          totalPatients={patientsData.total}
          dailyBookings={dailyBookings}
          currentPage={page}
        />
      </main>
    </div>
  );
};

export default AdminPage;
