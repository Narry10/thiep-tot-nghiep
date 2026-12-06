"use client";

import { motion } from "motion/react";
import { useMusicViewModel } from "@/viewmodels/useMusicViewModel";

/** Nút nhạc tròn: icon nốt nhạc. Khi đang phát có vòng nhấp nháy; khi chưa phát, nút nhảy liên tục để báo hiệu cần bấm bật nhạc. */
export function MusicButton({ url }: { url: string }) {
  const { playing, toggle } = useMusicViewModel(url);

  return (
    <motion.button
      type="button"
      aria-label={playing ? "Tắt nhạc nền" : "Bật nhạc nền"}
      aria-pressed={playing}
      onClick={toggle}
      animate={playing ? { y: 0 } : { y: [0, -7, 0] }}
      transition={
        playing ? { duration: 0.2 } : { duration: 1.1, repeat: Infinity, ease: "easeInOut" }
      }
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.92 }}
      className="nav-noel-red flex size-11 cursor-pointer items-center justify-center rounded-full text-[#f0d696] md:size-14"
    >
      <span className="relative flex size-full items-center justify-center">
        {playing && (
          <span
            aria-hidden
            className="absolute inset-0 animate-ping rounded-full border-2 border-gold-soft opacity-60"
          />
        )}
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="relative size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" fill="currentColor" />
          <circle cx="18" cy="16" r="3" fill="currentColor" />
          {!playing && <path d="M3 3l18 18" stroke="#e3cfa6" strokeWidth="2.2" />}
        </svg>
      </span>
    </motion.button>
  );
}
