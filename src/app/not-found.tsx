import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-6xl font-bold text-green-500">404</h1>
      <h2 className="text-xl font-semibold text-white">Page not found</h2>
      <p className="text-dark-600 text-sm">
        The page you&apos;re looking for doesn&apos;t exist.
      </p>
      <Button asChild className="bg-green-500 hover:bg-green-600 text-white">
        <Link href="/">Go home</Link>
      </Button>
    </div>
  );
}
