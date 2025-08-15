import React from "react";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { DotPattern } from "../magicui/dot-pattern";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <>
      <div className="relative flex items-center justify-between mx-auto p-4 max-w-7xl rounded-2xl mt-4 overflow-hidden bg-background">
        <DotPattern
          className={cn(
        "absolute inset-0 z-0 [mask-image:radial-gradient(700px_circle_at_center,white,transparent)]"
          )}
        />
        <div className="relative z-10 mx-auto max-w-4xl mt-12">
          <div className="text-center">
        <h1 className="text-5xl font-semibold tracking-tight text-balance text-primary sm:text-7xl">
          Plan Together, Stay in Sync
        </h1>
        <p className="mt-8 text-lg font-medium text-pretty text-gray-400/70 sm:text-xl/8">
          DuoPlan is a streamlined planning tool designed for partners and
          close collaborators who need to stay coordinated without the
          complexity of traditional calendar apps. From appointments and
          travel plans to daily routines and shared tasks, DuoPlan offers a
          clean, intuitive interface built for two.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button className="rounded-md bg-green-600/90 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-green-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600">
            Get Started
          </Button>
          <Button variant="secondary">
            Learn more <ArrowRight />
          </Button>
          <a href="#" className="text-sm/6 font-semibold text-gray-500/80"></a>
        </div>
          </div>
        </div>
      </div>
    </>
  );
}
