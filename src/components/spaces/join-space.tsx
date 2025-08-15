// src/components/spaces/join-space.tsx
"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function JoinSpaceClient({ inviteKey }: { inviteKey: string }) {
  const [status, setStatus] = useState<"loading" | "success" | "error" | "unauthorized" | "notfound" | "full">("loading");
  const [spaceName, setSpaceName] = useState<string | undefined>();

  useEffect(() => {
    const join = async () => {
      const res = await fetch("/api/join-space", {
        method: "POST",
        body: JSON.stringify({ key: inviteKey }),
        headers: { "Content-Type": "application/json" },
      });
      const result = await res.json();
      setStatus(result.status);
      if (result.spaceName) setSpaceName(result.spaceName);
      setStatus(result.status);
    };

    join();
  }, [inviteKey]);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Joining space...</p>
      </div>
    );
  }

  const content = {
    success: {
      icon: <CheckCircle2 className="h-10 w-10 text-green-600" />,
      title: "Successfully Joined!",
      message: `You've joined the space: "${spaceName}".`,
      linkHref: "/spaces",
      linkText: "Go to My Spaces",
    },
    full: {
      icon: <XCircle className="h-10 w-10 text-red-500" />,
      title: "Space is Full",
      message: "This space already has the maximum number of users.",
      linkHref: "/dashboard",
      linkText: "Go to Dashboard",
    },
    notfound: {
      icon: <XCircle className="h-10 w-10 text-red-500" />,
      title: "Invalid Invite Link",
      message: "This invite link does not point to a valid space.",
      linkHref: "/dashboard",
      linkText: "Go to Dashboard",
    },
    unauthorized: {
      icon: <XCircle className="h-10 w-10 text-red-500" />,
      title: "Not Signed In",
      message: "Please sign in to join a space.",
      linkHref: "/login",
      linkText: "Go to Login",
    },
    error: {
      icon: <XCircle className="h-10 w-10 text-red-500" />,
      title: "Error",
      message: "Something went wrong.",
      linkHref: "/dashboard",
      linkText: "Go to Dashboard",
    },
  }[status];

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 px-4">
      <div className="absolute top-1/5 flex items-center gap-3">
        <Image src="/duoplan.png" alt="logo" width={38} height={38} />
        <span className="font-medium text-2xl">DuoPlan</span>
      </div>
      <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md p-8 max-w-md w-full text-center">
        <div className="flex items-center justify-center gap-2">
          {content.icon}
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{content.title}</h2>
        </div>
        {content.message && (
          <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
            {content.message}
          </p>
        )}
        <Link
          href={content.linkHref!}
          className="mt-6 inline-block bg-green-600 text-white px-4 py-2 rounded transition"
        >
          {content.linkText}
        </Link>
      </div>
    </div>
  );
}


// // src/components/spaces/join-space.tsx
// "use client";

// import { useEffect, useState } from "react";
// import { CheckCircle2, XCircle } from "lucide-react";
// import Image from "next/image";
// import Link from "next/link";

// type Status = "success" | "error" | "full" | "notfound" | "unauthorized" | "loading";

// export function JoinSpaceClient({ inviteKey }: { inviteKey: string }) {
//   const [status, setStatus] = useState<Status>("loading");
//   const [spaceName, setSpaceName] = useState<string | undefined>();

//   useEffect(() => {
//     const join = async () => {
//       try {
//         const res = await fetch("/api/join-space", {
//           method: "POST",
//           body: JSON.stringify({ key: inviteKey }),
//           headers: { "Content-Type": "application/json" },
//         });

//         const data = await res.json();
//         setStatus(data.status);
//         if (data.spaceName) setSpaceName(data.spaceName);
//       } catch {
//         setStatus("error");
//       }
//     };

//     join();
//   }, [inviteKey]);

//   if (status === "loading") {
//     return <p className="text-center mt-10">Joining space...</p>;
//   }

//   const content = {
//     success: {
//       icon: <CheckCircle2 className="h-10 w-10 text-green-600" />,
//       title: "Successfully Joined!",
//       message: `You’ve joined the space: "${spaceName}".`,
//       linkHref: "/spaces",
//       linkText: "Go to My Spaces",
//     },
//     full: {
//       icon: <XCircle className="h-10 w-10 text-red-500" />,
//       title: "Space is Full",
//       message: "This space already has the maximum number of users.",
//       linkHref: "/dashboard",
//       linkText: "Go to Dashboard",
//     },
//     notfound: {
//       icon: <XCircle className="h-10 w-10 text-red-500" />,
//       title: "Invalid Invite Link",
//       message: "This invite link does not point to a valid space.",
//       linkHref: "/dashboard",
//       linkText: "Go to Dashboard",
//     },
//     unauthorized: {
//       icon: <XCircle className="h-10 w-10 text-red-500" />,
//       title: "Not Signed In",
//       message: "Please sign in to join a space.",
//       linkHref: "/login",
//       linkText: "Go to Login",
//     },
//     error: {
//       icon: <XCircle className="h-10 w-10 text-red-500" />,
//       title: "Error",
//       message: "Something went wrong.",
//       linkHref: "/dashboard",
//       linkText: "Go to Dashboard",
//     },
//   }[status];

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-900 px-4">
//       <div className="absolute top-1/5 flex items-center gap-3">
//         <div className="text-primary-foreground flex size-10 items-center justify-center rounded-md">
//           <Image
//             src="/duoplan.png"
//             alt={"DuoPlan logo"}
//             height="38"
//             width="38"
//             className="rounded-lg"
//             unoptimized
//           />
//         </div>
//         <span className="font-medium text-2xl">DuoPlan</span>
//       </div>

//       <div className="bg-white dark:bg-neutral-800 rounded-xl shadow-md p-8 max-w-md w-full text-center border dark:border-neutral-700">
//         <div className="flex items-center justify-center gap-2">
//           {content.icon}
//           <h2 className="text-xl font-semibold text-gray-900 dark:text-white m-0">
//             {content.title}
//           </h2>
//         </div>
//         <p className="text-gray-600 dark:text-gray-300 text-sm mt-2">
//           {content.message}
//         </p>
//         <Link
//           href={content.linkHref}
//           className="mt-6 inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 dark:hover:bg-green-500 transition"
//         >
//           {content.linkText}
//         </Link>
//       </div>
//     </div>
//   );
// }
