import Image from "next/image";
import React from "react";
import { Button } from "../ui/button";
import { ModeToggle } from "../ui/mode-toggle";
import Link from "next/link";

export default function Navbar() {
  return (
    <>
      <div className="flex items-center justify-between mx-auto border border-accent p-4 max-w-7xl rounded-2xl mt-4">
        <div className="inline-flex items-center gap-2">
          <Image
            src={"/duoplan.png"}
            alt={"duoplan logo"}
            width={42}
            height={42}
            unoptimized
            className="rounded-lg"
          />
          <p className="font-semibold text-3xl">DuoPlan</p>
        </div>
        <div className="inline-flex gap-2">
          <ModeToggle />

          <Link href="/login">
            <Button
              variant="outline"
              className="rounded-md text-green-600 text-sm font-semibold shadow-xs hover:text-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
            >
              Login
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
}
