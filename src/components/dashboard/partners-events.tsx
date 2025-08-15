import React, { useState } from "react";
import { Button } from "../ui/button";
import { Triangle } from "lucide-react";
import PartnersEventList from "../events/partners-events"; // Rename appropriately
import { AnimatePresence, motion } from "framer-motion";

export default function PartnersEvents({ spaceId }: { spaceId: string }) {
  const [expanded, setExpanded] = useState(false);

  const toggleExpand = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className="w-full">
      <div className="inline-flex items-center justify-between w-full">
        <h4 className="flex justify-start text-left pl-2">Partner&apos;s Events</h4>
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
            key="partnersEventList"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
  <PartnersEventList spaceId={spaceId} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
