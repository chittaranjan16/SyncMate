"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Globe } from "@/components/magicui/globe";

export default function Error() {
  const [countdown, setCountdown] = useState(7);
  const router = useRouter();

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-6 relative">
      {/* Globe positioned in the background covering the full viewport */}
      <Globe className="absolute top-[-6rem] left-0 right-0 h-full w-full filter invert opacity-30" />
      
      <div className="relative text-center z-10">
        <h1 className="text-6xl font-bold text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-neutral-300 mb-4">
          Page Not Found
        </h2>
        <p className="text-lg text-neutral-400 mb-8">
          The page you&apos;re looking for doesn&apos;t exist or is temporarily unavailable.
        </p>
        <div className="space-y-4">
          <p className="text-neutral-500">
            Redirecting to dashboard in {countdown} seconds...
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/dashboard"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md transition-colors"
            >
              Go to Dashboard
            </Link>
            <Link
              href="/"
              className="bg-transparent border border-neutral-600 text-white px-6 py-2 rounded-md hover:bg-neutral-800 transition-colors"
            >
              Go Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
