// src/app/(events)/events/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Events',
  description: 'Events for DuoPlan',
};

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background">
      {children}
    </div>
  );
}
