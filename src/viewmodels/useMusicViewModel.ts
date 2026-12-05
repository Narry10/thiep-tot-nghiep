"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Nút nhạc nền: bật / tắt, tự quay khi đang phát */
export function useMusicViewModel(url: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    if (url && !audioRef.current) {
      audioRef.current = new Audio(url);
      audioRef.current.loop = true;
    }
    const audio = audioRef.current;
    const next = !playing;
    setPlaying(next);
    if (!audio) return;
    if (next) audio.play().catch(() => setPlaying(false));
    else audio.pause();
  }, [url, playing]);

  useEffect(() => () => audioRef.current?.pause(), []);

  return { playing, toggle };
}
