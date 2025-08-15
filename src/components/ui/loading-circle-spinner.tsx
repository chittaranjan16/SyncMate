"use client"

import { motion } from "framer-motion"

export default function LoadingCircleSpinner() {
  return (
    <div className="flex justify-center items-center p-10 rounded">
      <motion.div
        className="w-[50px] h-[50px] rounded-full border-4 border-t-[#14ad47] border-border"
        animate={{ rotate: 360 }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  )
}
