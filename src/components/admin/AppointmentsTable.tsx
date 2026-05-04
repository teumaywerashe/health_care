"use client";

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AppointmentModal from "./AppointmentModal";
import { Appointment } from "@/types";
import { formatDateTime, getStatusColor } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

interface AppointmentsTableProps {
  appointments: Appointment[];
  total: number;
  page: number;
  onPageChange: (page: number) => void;
  onSearch: (search: string) => void;
  onStatusFilter: (status: string) => void;
}

const AppointmentsTable = ({
  appointments,
  total,
  page,
  onPageChange,
  onSearch,
  onStatusFilter,
}: AppointmentsTableProps) => {
  const [search, setSearch] = useState("");
  const limit = 10;
  const totalPages = Math.ceil(total / limit);

  const handleSearch = (value: string) => {
    setSearch(value);
    onSearch(value);
  };

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search appointments..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9 bg-dark-400 border-dark-500"
          />
        </div>
        <Select onValueChange={onStatusFilter} defaultValue="all">
          <SelectTrigger className="w-[180px] bg-dark-400 border-dark-500">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent className="bg-dark-400 border-dark-500">
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="scheduled">Scheduled</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="cancelled">Cancelled</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-lg border border-dark-500 overflow-hidden">
        <Table>
          <TableHeader className="bg-dark-200">
            <TableRow className="border-dark-500 hover:bg-transparent">
              <TableHead className="text-dark-600">Patient</TableHead>
              <TableHead className="text-dark-600">Date</TableHead>
              <TableHead className="text-dark-600">Status</TableHead>
              <TableHead className="text-dark-600">Doctor</TableHead>
              <TableHead className="text-dark-600">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-dark-600">
                  No appointments found
                </TableCell>
              </TableRow>
            ) : (
              appointments.map((appointment) => (
                <TableRow
                  key={appointment.$id}
                  className="border-dark-500 hover:bg-dark-300"
                >
                  <TableCell className="font-medium">
                    {appointment.patient?.name ?? "Unknown"}
                  </TableCell>
                  <TableCell className="text-dark-600">
                    {formatDateTime(appointment.schedule)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      className={`${getStatusColor(appointment.status)} text-white capitalize`}
                    >
                      {appointment.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-dark-600">
                    Dr. {appointment.primaryPhysician}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <AppointmentModal
                        type="schedule"
                        patientId={appointment.patient?.$id}
                        userId={appointment.userId}
                        appointment={appointment}
                      />
                      <AppointmentModal
                        type="cancel"
                        patientId={appointment.patient?.$id}
                        userId={appointment.userId}
                        appointment={appointment}
                      />
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-dark-600">
            Showing {(page - 1) * limit + 1}–{Math.min(page * limit, total)} of{" "}
            {total} appointments
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="border-dark-500"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="border-dark-500"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentsTable;
