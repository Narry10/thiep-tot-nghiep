"use client";

import { Fragment } from "react";
import { useTypewriterViewModel } from "@/viewmodels/useTypewriterViewModel";

export function Typewriter({
  lines,
  className = "mt-[18px] min-h-[52px] text-[17px] text-wine",
}: {
  lines: string[];
  className?: string;
}) {
  const { doneLines, currentText } = useTypewriterViewModel(lines);

  return (
    <div
      className={`text-center leading-[1.5] font-semibold tracking-[2px] ${className}`}
    >
      {doneLines.map((l, i) => (
        <Fragment key={i}>
          {l}
          <br />
        </Fragment>
      ))}
      {currentText}
      <span className="ml-0.5 inline-block h-[17px] w-px animate-blink bg-wine align-[-2px]" />
    </div>
  );
}
