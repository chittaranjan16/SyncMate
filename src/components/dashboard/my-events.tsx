import React, { useState } from "react";
import { Button } from "../ui/button";
import { Triangle } from "lucide-react";
import EventList from "../events/my-events"; // Assuming renamed for clarity
import { AnimatePresence, motion } from "framer-motion";

export default function MyEvents({ spaceId }: { spaceId: string }) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className="w-full">
      <div className="inline-flex items-center justify-between w-full">
        <h4 className="flex justify-start text-left pl-2">My Events</h4>
        <Button
          variant="ghost"
          className="mr-2"
          onClick={toggleExpand}
        >
          <Triangle
            className={`transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          />
        </Button>
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="eventList"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <EventList spaceId={spaceId} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
