"use client";

import { motion } from "motion/react";

export function MapButton({ href }: { href: string }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -2, boxShadow: "0 10px 20px rgba(107,15,26,.32)" }}
      whileTap={{ scale: 0.95 }}
      className="mt-3 inline-block rounded-full bg-wine px-5 py-[9px] text-[13px] font-bold tracking-[1.5px] text-paper no-underline shadow-[0_6px_14px_rgba(107,15,26,.25)]"
    >
      XEM CHỈ ĐƯỜNG
    </motion.a>
  );
}
