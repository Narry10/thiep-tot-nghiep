"use client";

import { MusicButton } from "./MusicButton";

/** Thanh điều hướng nổi góc phải dưới, gồm hai viên kính tách rời:
 *  - Trái: nút tròn cuộn tới section kế tiếp.
 *  - Phải: viên kính bật/tắt nhạc có nhãn.
 *  Cùng một kiểu kính (liquid glass): nền mờ, viền sáng, highlight trong. */
export function FloatingNav({ musicUrl }: { musicUrl: string }) {
  const scrollNext = () => {
    window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-3 right-[max(10px,calc(50%-226px))] z-50 flex items-center gap-2 md:bottom-5 md:right-[max(14px,calc(50%-296px))] md:gap-3 lg:right-[max(14px,calc(50%-326px))]">
      <button
        type="button"
        aria-label="Cuộn tới section tiếp theo"
        onClick={scrollNext}
        className="nav-noel-green flex size-11 cursor-pointer items-center justify-center rounded-full text-[#f0d696] transition-transform hover:scale-105 active:scale-95 md:size-14"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 5v14" />
          <path d="M6 13l6 6 6-6" />
        </svg>
      </button>

      <MusicButton url={musicUrl} />
    </div>
  );
}
