// src/app/(dashboard)/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Dashboard for DuoPlan',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background">
      {children}
    </div>
  );
}
