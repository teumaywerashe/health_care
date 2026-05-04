"use client";

import { useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import StatCard from "./StatCard";
import AppointmentsTable from "./AppointmentsTable";
import { Appointment, AppointmentCounts } from "@/types";
import {
  CalendarCheck2,
  Clock,
  XCircle,
  Users,
  TrendingUp,
} from "lucide-react";

interface AdminDashboardProps {
  appointments: Appointment[];
  totalAppointments: number;
  counts: AppointmentCounts;
  totalPatients: number;
  dailyBookings: number;
  currentPage: number;
}

const AdminDashboard = ({
  appointments,
  totalAppointments,
  counts,
  totalPatients,
  dailyBookings,
  currentPage,
}: AdminDashboardProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const updateParams = (updates: Record<string, string>) => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value) params.set(key, value);
        else params.delete(key);
      });
      router.push(`/admin?${params.toString()}`);
    });
  };

  return (
    <div className="space-y-8 w-full">
      {/* Analytics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          type="appointments"
          count={counts.scheduledCount}
          label="Scheduled appointments"
          icon={CalendarCheck2}
        />
        <StatCard
          type="pending"
          count={counts.pendingCount}
          label="Pending appointments"
          icon={Clock}
        />
        <StatCard
          type="cancelled"
          count={counts.cancelledCount}
          label="Cancelled appointments"
          icon={XCircle}
        />
        <div className="stat-card bg-gradient-to-br from-purple-600 to-purple-800">
          <div className="flex items-center gap-4">
            <Users className="h-8 w-8 text-white" />
            <h2 className="text-32-bold text-white">{totalPatients}</h2>
          </div>
          <p className="text-14-regular text-white/80">Total patients</p>
        </div>
      </section>

      {/* Daily Bookings */}
      <div className="flex items-center gap-3 rounded-lg border border-dark-500 bg-dark-400 p-4">
        <TrendingUp className="h-5 w-5 text-green-500" />
        <p className="text-dark-700">
          <span className="text-white font-semibold">{dailyBookings}</span>{" "}
          new bookings today
        </p>
      </div>

      {/* Appointments Table */}
      <section className="space-y-4">
        <h2 className="sub-header">Recent Appointments</h2>
        <AppointmentsTable
          appointments={appointments}
          total={totalAppointments}
          page={currentPage}
          onPageChange={(page) => updateParams({ page: String(page) })}
          onSearch={(search) => updateParams({ search, page: "1" })}
          onStatusFilter={(status) => updateParams({ status, page: "1" })}
        />
      </section>
    </div>
  );
};

export default AdminDashboard;
