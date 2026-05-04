"use client";

import { useState, useCallback } from "react";
import { Appointment, AppointmentCounts } from "@/types";

interface AppointmentsState {
  appointments: Appointment[];
  total: number;
  counts: AppointmentCounts;
  isLoading: boolean;
  error: string | null;
}

/**
 * Custom hook for managing appointment state on the client.
 * Server-side fetching is handled by Server Components / Server Actions.
 */
export function useAppointments(initialData?: {
  appointments: Appointment[];
  total: number;
  counts: AppointmentCounts;
}) {
  const [state, setState] = useState<AppointmentsState>({
    appointments: initialData?.appointments ?? [],
    total: initialData?.total ?? 0,
    counts: initialData?.counts ?? {
      scheduledCount: 0,
      pendingCount: 0,
      cancelledCount: 0,
      totalCount: 0,
    },
    isLoading: false,
    error: null,
  });

  const updateAppointmentStatus = useCallback(
    (appointmentId: string, status: Appointment["status"]) => {
      setState((prev) => ({
        ...prev,
        appointments: prev.appointments.map((appt) =>
          appt.$id === appointmentId ? { ...appt, status } : appt
        ),
      }));
    },
    []
  );

  return {
    ...state,
    updateAppointmentStatus,
  };
}
