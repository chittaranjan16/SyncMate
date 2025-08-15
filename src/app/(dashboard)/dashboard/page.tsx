// src/app/(dashboard)/dashboard/page.tsx

import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { SiteHeader } from "@/components/dashboard/site-header";
import SpaceList from "@/components/dashboard/space-list";
import FullPageCalendar from "@/components/dashboard/full-page-calendar";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
// import { prisma } from "@/lib/prisma" 
import { getUserSpaces } from "@/lib/actions/get-user-spaces";
import { TimeGreeting } from "@/components/dashboard/time-greeting";

export default async function Dashboard() {
  const session = await auth();

  // ✅ Redirect to homepage if not authenticated
  if (!session?.user) {
    redirect("/login");
  }

  // const userId = session.user.id
  const spaces = await getUserSpaces()

  // Pick the first space for now (can later make it user-selectable)
    const currentSpace = spaces[0]
  
    if (!currentSpace) {
      return <div className="p-4">You don&apos;t belong to any space yet.</div>
    }

  // 🔍 Get all future events created by the user
  // const events = await prisma.event.findMany({
  //   where: {
  //     authorId: userId,
  //     startAt: {
  //       gte: new Date(),
  //     },
  //   },
  //   orderBy: {
  //     startAt: "asc",
  //   },
  // })

  return (
    <div className="flex bg-sidebar">
      {/* LEFT FIXED SIDEBAR (SpaceList) */}
      <div className="z-50 mt-2 bg-background rounded-lg">
        <SpaceList />
      </div>

      {/* MAIN DASHBOARD LAYOUT */}
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        {/* App Sidebar */}
        <AppSidebar variant="inset" className="ml-16" spaceId={currentSpace.id} />

        {/* Main content */}
        <SidebarInset>
          <SiteHeader />

          <main className="flex-1 px-4 py-4 lg:px-6 md:py-6">
            <div className="flex mx-auto justify-between items-center">
              <TimeGreeting />
              <Link href="/create-events">
                <Button>
                  <Plus /> New Event
                </Button>
              </Link>
            </div>
            <FullPageCalendar spaceId={currentSpace.id} />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
