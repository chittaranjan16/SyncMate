import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";

import CTA from "@/components/landing/CTA";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";

export default async function Home() {
  const session = await auth();

  // ✅ Redirect to /dashboard if already logged in
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <div>
      <Navbar />
      <Hero />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
}
