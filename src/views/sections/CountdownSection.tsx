"use client";

import { AnimatePresence, motion } from "motion/react";
import { useCountdownViewModel } from "@/viewmodels/useCountdownViewModel";
import { Reveal } from "../components/Reveal";

interface CountdownSectionProps {
  isoDate: string;
  doneText: string;
}

export function CountdownSection({ isoDate, doneText }: CountdownSectionProps) {
  const { cells, isOver } = useCountdownViewModel(isoDate);

  return (
    <section className="relative z-[4] px-3.5 pt-1.5 pb-[46px] text-center">
      <Reveal>
        <div className="grid grid-cols-4 items-end">
          {cells.map((c, i) => {
            const last = i === cells.length - 1;
            return (
              <div key={c.key}>
                <div
                  className={`relative text-[clamp(40px,13vw,56px)] leading-none font-semibold tabular-nums ${
                    last ? "text-gold" : "text-wine"
                  }`}
                >
                  <span className="relative inline-block overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={c.value}
                        className="inline-block"
                        initial={{ y: "-60%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "60%", opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                      >
                        {c.value}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  {!last && (
                    <span className="absolute -top-1 -right-1.5 font-normal text-gold">:</span>
                  )}
                </div>
                <div className="mt-2 text-xs font-bold tracking-[2.5px] text-muted">{c.label}</div>
              </div>
            );
          })}
        </div>

        {isOver && (
          <motion.div
            className="mt-2 font-script text-[38px] text-wine"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            {doneText}
          </motion.div>
        )}
      </Reveal>
    </section>
  );
}
