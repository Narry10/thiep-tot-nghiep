"use client";

import { Fragment } from "react";
import { useTypewriterViewModel } from "@/viewmodels/useTypewriterViewModel";

export function Typewriter({ lines }: { lines: string[] }) {
  const { doneLines, currentText } = useTypewriterViewModel(lines);

  return (
    <div className="mt-[18px] min-h-[52px] text-center text-[17px] leading-[1.5] font-semibold tracking-[2px] text-wine">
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
