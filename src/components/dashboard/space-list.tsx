"use server";

import Image from "next/image";
import React from "react";
import { Separator } from "../ui/separator";
import { NavUser } from "./nav-user";
import { SidebarProvider } from "../ui/sidebar";
import { auth } from "@/lib/auth";
import CreateSpaceButton from "./create-space-button";
import { getUserSpaces } from "@/lib/actions/get-user-spaces";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "../ui/button";
import { UserCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function SpaceList() {
  const session = await auth();

  if (!session?.user) return null;

  const spaces = await getUserSpaces();
  const currentUserEmail = session.user.email;

  return (
    <div className="flex h-screen w-16 flex-col items-center gap-2 py-4 rounded-lg">
      <a href="#">
        <Image
          src={"/duoplan.png"}
          alt={"duoplan logo"}
          width={42}
          height={42}
          unoptimized
          className="rounded-md mb-2"
        />
      </a>

      <SidebarProvider className="flex min-h-auto">
        <NavUser
          user={{
            name: session.user.name || "User",
            email: session.user.email || "No email",
            image: session.user.image,
          }}
        />
      </SidebarProvider>

      <Separator />

      <div className="flex flex-col gap-2 mt-4">
        <CreateSpaceButton />

        {spaces.map((space) => {
          const allUsers = space.users.map((u) => u.user);
          const creator = space.users.find((u) => u.role === "creator")?.user;
          const partner = space.users.find(
            (u) => u.user.email !== currentUserEmail
          )?.user;
          const initials = (space.name || "Unknown Space")
            .split(" ")
            .map((word) => word[0]?.toUpperCase())
            .join("")
            .slice(0, 2);

          return (
            <Tooltip key={space.id}>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-12 h-12 rounded-lg bg-accent hover:bg-accent/80"
                >
                  {initials}
                </Button>
              </TooltipTrigger>
              <TooltipContent className="text-sm max-w-[220px]">
                <div className="flex items-center gap-2 mb-1">
                  {/* Avatars */}
                  <div className="flex -space-x-2">
                    {allUsers.map((user, index) => (
                      <Avatar key={user.id || index} className="w-5 h-5 border border-white">
                        <AvatarImage src={user.image ?? undefined} alt={user.name || "User"} />
                        <AvatarFallback className="text-xs bg-muted">
                          <UserCircle2 className="w-3 h-3" />
                        </AvatarFallback>
                      </Avatar>
                    ))}
                  </div>

                  {/* Space Name */}
                  <div className="font-semibold">{space.name}</div>
                </div>

                <div>Creator: {creator?.name || "Unknown"}</div>
                <div>Partner: {partner?.name || "Not joined yet"}</div>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
}
