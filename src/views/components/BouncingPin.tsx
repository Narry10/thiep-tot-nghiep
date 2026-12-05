"use client";

import { motion } from "motion/react";

export function BouncingPin() {
  return (
    <div className="mx-auto mt-3 h-[34px] w-[26px] text-wine">
      <motion.svg
        viewBox="0 0 24 32"
        fill="currentColor"
        aria-hidden
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 1.8, ease: "easeInOut", repeat: Infinity }}
      >
        <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.8 12 32 12 32s12-11.2 12-20.1C24 5.3 18.6 0 12 0zm0 16.5a4.6 4.6 0 1 1 0-9.2 4.6 4.6 0 0 1 0 9.2z" />
      </motion.svg>
    </div>
  );
}
