"use client";

import { motion } from "motion/react";

interface SashProps {
  name: string;
  lines: string[];
}

/** Dải băng đỏ đô thả xuống */
export function Sash({ name, lines }: SashProps) {
  return (
    <motion.div
      className="absolute top-[42px] left-5 z-[3] flex h-[450px] w-[104px] origin-top flex-col items-center bg-linear-to-r from-wine-dark via-wine-2 to-wine drop-shadow-[0_10px_20px_rgba(62,7,16,.35)] clip-sash"
      initial={{ scaleY: 0, opacity: 0 }}
      animate={{ scaleY: 1, opacity: 1 }}
      transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1], delay: 0.2 }}
    >
      <div className="absolute inset-x-2 top-2 bottom-0 border-[1.2px] border-b-0 border-gold-soft clip-sash" />

      <motion.div
        className="mt-[54px] font-soft text-[25px] font-semibold tracking-[5px] whitespace-nowrap text-[#fbf1e4] writing-vertical"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1 }}
      >
        {name}
      </motion.div>

      <motion.div
        className="mt-5 px-2.5 text-center text-[7px] leading-[1.5] font-semibold tracking-[.3px] whitespace-nowrap text-gold-soft"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.3 }}
      >
        <span className="mb-[3px] block text-[10px] tracking-[2px]">— ✦ —</span>
        {lines.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </motion.div>
    </motion.div>
  );
}
