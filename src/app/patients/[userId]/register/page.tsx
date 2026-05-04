import { getUser } from "@/services/patient.service";
import RegisterForm from "@/components/forms/RegisterForm";
import { redirect } from "next/navigation";

const RegisterPage = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}) => {
  const { userId } = await params;
  const user = await getUser(userId).catch(() => null);

  if (!user) redirect("/");

  const userForForm = {
    $id: user.$id,
    name: user.name ?? "",
    email: user.email ?? "",
    phone: user.phone ?? "",
  };

  return (
    <div className="flex h-screen max-h-screen">
      <section className="remove-scrollbar container">
        <div className="sub-container max-w-[860px] flex-1 flex-col py-10">
          <div className="flex items-center gap-2 mb-12">
            <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">H</span>
            </div>
            <span className="text-white font-bold text-xl">HealthCare</span>
          </div>

          <RegisterForm user={userForForm as never} />

          <p className="copyright py-12">© 2024 HealthCare Platform</p>
        </div>
      </section>

      <div className="side-img max-w-[390px] hidden md:flex bg-gradient-to-b from-green-900 to-green-700 items-center justify-center">
        <div className="text-center text-white p-8">
          <div className="h-16 w-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">H</span>
          </div>
          <p className="text-green-200">Complete your profile to get started</p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
