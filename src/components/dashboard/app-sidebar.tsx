"use client";

import * as React from "react";
import { Sidebar, SidebarContent } from "@/components/ui/sidebar";
import { Separator } from "../ui/separator";
import MyEvents from "./my-events";
import PartnersEvents from "./partners-events";
import { Button } from "../ui/button";
import Link from "next/link";

export function AppSidebar({
  spaceId,
  useDateContext = false,
  ...props
}: { spaceId: string; useDateContext?: boolean } & React.ComponentProps<typeof Sidebar>) {
  // Suppress unused variable warning for useDateContext
  void useDateContext;
  
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarContent className="bg-background rounded-lg w-full">
        {/* Wrap Calendar in a flex container that centers it */}
        {/* <div className="w-full flex justify-center">
          {useDateContext ? <Calendar01 /> : <CalendarStandalone />}
        </div> */}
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
