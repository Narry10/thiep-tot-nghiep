"use client";

import { motion } from "motion/react";
import { useMusicViewModel } from "@/viewmodels/useMusicViewModel";

export function MusicButton({ url }: { url: string }) {
  const { playing, toggle } = useMusicViewModel(url);

  return (
    <motion.button
      type="button"
      aria-label="Bật/tắt nhạc"
      aria-pressed={playing}
      onClick={toggle}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      className={`fixed top-[42vh] right-[max(14px,calc(50%-226px))] md:right-[max(14px,calc(50%-296px))] lg:right-[max(14px,calc(50%-326px))] z-50 size-[50px] cursor-pointer rounded-full border-2 border-gold-soft bg-disc shadow-[0_4px_14px_rgba(62,7,16,.35)] ${
        playing ? "animate-spin-slow" : ""
      }`}
    />
  );
}
