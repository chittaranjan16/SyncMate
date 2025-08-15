import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "../ui/mode-toggle";
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
      <Link href="/" className="flex items-center gap-2">
        <div className="inline-flex items-center gap-2">
          <Image
            src={"/duoplan.png"}
            alt={"duoplan logo"}
            width={28}
            height={28}
            unoptimized
            className="rounded-sm"
          />
          <p className="font-semibold text-xl">DuoPlan</p>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <Button asChild variant="outline" className="hidden sm:flex">
          <Link href="/login">Log In</Link>
        </Button>
        <ModeToggle />
      </div>
    </header>
  );
}
