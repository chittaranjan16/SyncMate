import React from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import { Badge } from "../ui/badge";

export default function CTA() {
  return (
    <>
      <div className="text-center items-center mx-auto p-4 max-w-7xl rounded-2xl mt-12">
        <Badge
          variant="secondary"
          className="font-medium text-lg justify-start"
        >
          Ready to get started?
        </Badge>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight text-pretty text-primary sm">
          Use our app to simplify your shared scheduling with your closed ones.
        </h3>

        <Button
          asChild
          className="mt-6 bg-green-600/70 text-white hover:bg-green-600"
        >
          <Link href="/register">Try DuoPlan Now</Link>
        </Button>
      </div>
    </>
  );
}
