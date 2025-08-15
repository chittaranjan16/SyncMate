import {
  CalendarArrowUp,
  CheckSquareIcon,
  ClockArrowUp,
  Grid2X2,
  NotepadText,
  Share2Icon,
} from "lucide-react";
import Image from "next/image";
import React from "react";

const features = [
  {
    name: "Shared Calendar",
    description:
      "Keep your schedules in sync with a real-time shared calendar that updates instantly across devices.",
    icon: CalendarArrowUp,
  },
  {
    name: "Integrated Notes",
    description:
      "Attach detailed notes to calendar events or keep standalone notes for important information.",
    icon: NotepadText,
  },
  {
    name: "Seamless Sharing",
    description:
      "Share your calendar with your partner with just one click. No complicated setup required.",
    icon: Share2Icon,
  },
  {
    name: "Real-time Updates",
    description:
      "See changes instantly when your partner adds or modifies events on their calendar.",
    icon: ClockArrowUp,
  },
  {
    name: "Minimalist Design",
    description:
      "Clean, distraction-free interface that focuses on what matters most - your schedule.",
    icon: CheckSquareIcon,
  },
  {
    name: "Multiple Views",
    description:
      "Switch between day, week, and month views to plan your schedule at different levels of detail.",
    icon: Grid2X2,
  },
];

export default function Features() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-12 gap-x-16 items-start">
        {/* Left: Text Content */}
        <div className="lg:order-1 order-2">
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-primary">
            Key Features
          </h2>

          <dl className="mt-10 space-y-8 text-base text-gray-600">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-9">
                <dt className="font-semibold text-primary">
                  <feature.icon
                    aria-hidden="true"
                    className="absolute left-0 top-1 h-5 w-5 text-green-600"
                  />
                  {feature.name}
                </dt>
                <dd className="mt-1">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Image (mobile below text, desktop beside) */}
        <div className="lg:order-2 order-1">
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-blue-500 opacity-30 blur-3xl rounded-3xl" />
            <Image
              alt="Product screenshot"
              src="/product-screenshot.png"
              width={2432}
              height={1442}
              className="relative w-full max-w-full rounded-xl shadow-xl ring-1 ring-gray-400/10"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
