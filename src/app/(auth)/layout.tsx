// src/app/(auth)/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Auth',
  description: 'Authentication page for DuoPlan',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background">
      {children}
    </div>
  );
}
