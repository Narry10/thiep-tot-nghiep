"use client";

import { motion } from "motion/react";
import type { Photo } from "@/models/invitation.model";
import { useAlbumSliderViewModel } from "@/viewmodels/useAlbumSliderViewModel";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { CoverImage } from "../components/CoverImage";
import { TornEdge } from "../components/TornEdge";

const EASE = [0.2, 0.8, 0.2, 1] as const;

export function AlbumSection({ photos }: { photos: Photo[] }) {
  const { sliderRef, setSlideRef, active, goTo, onScroll, onPointerDown } = useAlbumSliderViewModel(
    photos.length,
  );

  return (
    <>
      <TornEdge
        height={40}
        layers={[{ top: 18, amp: 16, seed: TORN_SEEDS.albumTop, fill: "#fdf8f5" }]}
        className="pointer-events-none relative z-[3] h-[38px]"
        svgClassName="drop-shadow-[0_-4px_6px_rgba(62,7,16,.13)]"
      />

      <section className="relative z-[2] bg-linen pt-[18px] pb-[26px] text-center">
        <Reveal>
          <h3 className="font-script text-[48px] leading-[1.1] font-normal text-wine">Khoảnh khắc</h3>
        </Reveal>
        <Reveal delay={0.12} className="mt-1 text-[11px] font-bold tracking-[3px] text-muted">
          VUỐT ĐỂ XEM THÊM
        </Reveal>

        <Reveal delay={0.24}>
          <div
            ref={sliderRef}
            onScroll={onScroll}
            onPointerDown={onPointerDown}
            className="relative flex snap-x snap-mandatory gap-3 overflow-x-auto px-[12%] pt-[22px] pb-[26px] scrollbar-none"
          >
            {photos.map((p, i) => {
              const on = i === active;
              return (
                <motion.div
                  key={i}
                  ref={setSlideRef(i)}
                  className="aspect-[3/4] flex-[0_0_76%] md:flex-[0_0_300px] snap-center rounded-[28px] bg-paper p-[7px] shadow-[0_16px_34px_rgba(62,7,16,.18),0_0_0_1px_rgba(184,147,90,.3)]"
                  initial={false}
                  animate={{
                    scale: on ? 1 : 0.88,
                    opacity: on ? 1 : 0.5,
                    filter: on ? "saturate(1)" : "saturate(0.8)",
                  }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <div className="relative size-full overflow-hidden rounded-[22px] bg-blush">
                    <motion.div
                      key={on ? `on-${i}` : `off-${i}`}
                      className="absolute inset-0"
                      initial={on ? { scale: 1.08 } : false}
                      animate={{ scale: 1 }}
                      transition={{ duration: 7, ease: "easeOut" }}
                    >
                      <CoverImage photo={p} sizes="(max-width: 767px) 76vw, 300px" />
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </Reveal>

        <div className="flex justify-center gap-2">
          {photos.map((_, i) => (
            <motion.button
              key={i}
              type="button"
              aria-label={`Ảnh ${i + 1}`}
              onClick={() => goTo(i)}
              className="h-2 cursor-pointer rounded-full border-0 p-0"
              initial={false}
              animate={{
                width: i === active ? 26 : 8,
                backgroundColor: i === active ? "#6b0f1a" : "rgba(107,15,26,0.22)",
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          ))}
        </div>
      </section>

      <TornEdge
        height={40}
        layers={[{ top: 18, amp: 16, seed: TORN_SEEDS.albumBottom, fill: "#fdf8f5" }]}
        className="pointer-events-none relative z-[3] h-[38px]"
        svgClassName="-scale-y-100 drop-shadow-[0_-4px_6px_rgba(62,7,16,.13)]"
      />
    </>
  );
}
