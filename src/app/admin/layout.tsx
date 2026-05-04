import AdminPasskeyModal from "@/components/admin/AdminPasskeyModal";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AdminPasskeyModal />
      {children}
    </>
  );
}
