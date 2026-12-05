"use client";

import { useEffect, useState } from "react";

interface TypewriterOptions {
  startDelay?: number;
  charDelay?: number;
  lineDelay?: number;
  restartDelay?: number;
}

interface Cursor {
  started: boolean;
  line: number;
  char: number;
}

/** Hiệu ứng gõ chữ từng dòng, lặp lại vô hạn */
export function useTypewriterViewModel(
  lines: string[],
  { startDelay = 1400, charDelay = 95, lineDelay = 350, restartDelay = 3500 }: TypewriterOptions = {},
) {
  const [cursor, setCursor] = useState<Cursor>({ started: false, line: 0, char: 0 });

  useEffect(() => {
    const { started, line, char } = cursor;
    let next: Cursor;
    let delay: number;

    if (!started) {
      next = { started: true, line: 0, char: 0 };
      delay = startDelay;
    } else if (line < lines.length && char < lines[line].length) {
      next = { started, line, char: char + 1 };
      delay = charDelay;
    } else if (line < lines.length) {
      next = { started, line: line + 1, char: 0 };
      delay = lineDelay;
    } else {
      next = { started, line: 0, char: 0 };
      delay = restartDelay;
    }

    const id = setTimeout(() => setCursor(next), delay);
    return () => clearTimeout(id);
  }, [cursor, lines, startDelay, charDelay, lineDelay, restartDelay]);

  return {
    doneLines: lines.slice(0, cursor.line),
    currentText: (lines[cursor.line] ?? "").slice(0, cursor.char),
  };
}
