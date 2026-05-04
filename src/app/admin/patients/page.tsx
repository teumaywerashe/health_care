import Link from "next/link";
import { getAllPatients } from "@/services/patient.service";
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
import { formatDate } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";

const PatientsPage = async ({
  searchParams,
}: {
  searchParams: { page?: string };
}) => {
  const page = Number(searchParams.page) || 1;
  const { documents: patients, total } = await getAllPatients(page, 10).catch(
    () => ({ documents: [], total: 0 })
  );

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="mx-auto flex max-w-7xl flex-col space-y-8 px-4 py-8">
      <header className="admin-header">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
            <span className="text-white font-bold text-sm">H</span>
          </div>
          <span className="text-white font-bold text-xl">HealthCare</span>
        </Link>
        <Link href="/admin" className="text-green-500 hover:underline text-sm">
          ← Back to Dashboard
        </Link>
      </header>

      <div className="flex items-center gap-3">
        <Users className="h-6 w-6 text-green-500" />
        <h1 className="header">All Patients</h1>
        <Badge variant="outline" className="ml-2">
          {total} total
        </Badge>
      </div>

      <div className="rounded-lg border border-dark-500 overflow-hidden">
        <Table>
          <TableHeader className="bg-dark-200">
            <TableRow className="border-dark-500 hover:bg-transparent">
              <TableHead className="text-dark-600">Name</TableHead>
              <TableHead className="text-dark-600">Email</TableHead>
              <TableHead className="text-dark-600">Phone</TableHead>
              <TableHead className="text-dark-600">Gender</TableHead>
              <TableHead className="text-dark-600">Registered</TableHead>
              <TableHead className="text-dark-600">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {patients.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-dark-600"
                >
                  No patients found
                </TableCell>
              </TableRow>
            ) : (
              patients.map((patient) => (
                <TableRow
                  key={patient.$id}
                  className="border-dark-500 hover:bg-dark-300"
                >
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell className="text-dark-600">{patient.email}</TableCell>
                  <TableCell className="text-dark-600">{patient.phone}</TableCell>
                  <TableCell className="capitalize text-dark-600">
                    {patient.gender}
                  </TableCell>
                  <TableCell className="text-dark-600">
                    {formatDate(patient.$createdAt)}
                  </TableCell>
                  <TableCell>
                    <Link href={`/admin/patients/${patient.$id}`}>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-green-500"
                      >
                        View
                      </Button>
                    </Link>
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
            Page {page} of {totalPages}
          </p>
          <div className="flex gap-2">
            <Link
              href={`/admin/patients?page=${page - 1}`}
              aria-disabled={page === 1}
            >
              <Button
                variant="outline"
                size="icon"
                disabled={page === 1}
                className="border-dark-500"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </Link>
            <Link href={`/admin/patients?page=${page + 1}`}>
              <Button
                variant="outline"
                size="icon"
                disabled={page === totalPages}
                className="border-dark-500"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientsPage;
