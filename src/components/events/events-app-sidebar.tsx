"use client";

import Link from "next/link";
import { Button } from "../ui/button";
import Calendar01 from "../ui/calendar-01";
import CalendarStandalone from "../ui/calendar-standalone";
import { Separator } from "../ui/separator";
import { Sidebar, SidebarContent } from "../ui/sidebar";
import MyEvents from "../dashboard/my-events";
import PartnersEvents from "../dashboard/partners-events";

// import * as React from "react";
// import { Sidebar, SidebarContent } from "@/components/ui/sidebar";
// import Calendar01 from "../ui/calendar-01";
// import CalendarStandalone from "../ui/calendar-standalone";
// import { Separator } from "../ui/separator";
// import MyEvents from "./my-events";
// import PartnersEvents from "./partners-events";
// import { Button } from "../ui/button";
// import Link from "next/link";

export function AppSidebar({
  spaceId,
  useDateContext = false,
  ...props
}: { spaceId: string; useDateContext?: boolean } & React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarContent className="bg-background rounded-lg w-full">
        {/* Wrap Calendar in a flex container that centers it */}
        <div className="w-full flex justify-center">
          {useDateContext ? <Calendar01 /> : <CalendarStandalone />}
        </div>
        <Separator />
        <MyEvents spaceId={spaceId} />
        <Separator />
        <PartnersEvents spaceId={spaceId} />
        <Separator />
        <Button asChild variant="secondary" className="w-fit ml-2">
          <Link href="/events">View All Events</Link>
        </Button>
      </SidebarContent>
    </Sidebar>
  );
}
