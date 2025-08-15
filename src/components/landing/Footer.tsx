import Image from "next/image";
import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <>
      <div className="border border-t-2 mt-12">
        <div className="flex items-center justify-between mx-auto p-4 max-w-7xl rounded-2xl my-6">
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
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} DuoPlan. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Terms
            </Link>
            <Link
              href="https://anubhab.tech"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
