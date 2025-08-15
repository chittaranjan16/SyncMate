import { AppSidebar } from "@/components/events/events-app-sidebar";
import SpaceList from "@/components/dashboard/space-list";
import EventForm from "@/components/events/event-form";
import { SiteHeader } from "@/components/events/site-header2";
// import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { getUserSpaces } from "@/lib/actions/get-user-spaces";
import { auth } from "@/lib/auth";
// import { Plus } from "lucide-react";
// import Link from "next/link";
import { redirect } from "next/navigation";

export default async function CreateEvents() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const spaces = await getUserSpaces()

  // Pick the first space for now (can later make it user-selectable)
  const currentSpace = spaces[0]

  if (!currentSpace) {
    return <div className="p-4">You don&apos;t belong to any space yet.</div>
  }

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
            <h1 className="text-xl font-bold mb-4">Create a New Event</h1>
            <EventForm spaceId={currentSpace.id} />
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
