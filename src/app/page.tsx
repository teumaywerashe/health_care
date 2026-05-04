import Link from "next/link";
import PatientForm from "@/components/forms/PatientForm";

export default function Home() {
  return (
    <div className="flex h-screen max-h-screen">
      {/* Left: Form */}
      <section className="remove-scrollbar container my-auto">
        <div className="sub-container max-w-[496px]">
          <div className="flex items-center gap-2 mb-12">
            <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-white font-bold text-xl">HealthCare</span>
          </div>

          <PatientForm />

          <div className="text-14-regular mt-20 flex justify-between">
            <p className="text-dark-600">© 2024 HealthCare Platform</p>
            <Link href="/?admin=true" className="text-green-500 hover:underline">
              Admin
            </Link>
          </div>
        </div>
      </section>

      {/* Right: Hero */}
      <div className="side-img max-w-[50%] hidden md:flex bg-gradient-to-br from-green-900 to-green-700 items-center justify-center">
        <div className="text-center text-white p-12">
          <div className="h-24 w-24 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6">
            <span className="text-white font-bold text-4xl">H</span>
          </div>
          <h2 className="text-3xl font-bold mb-4">HealthCare Platform</h2>
          <p className="text-green-200 text-lg">Manage your appointments with ease</p>
        </div>
      </div>
    </div>
  );
}
