"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Nhạc nền: thử tự phát khi vào trang. Nếu trình duyệt chặn (chưa có thao tác người dùng),
 *  trạng thái vẫn là "chưa phát" để nút nhạc nhảy báo hiệu cần bấm. Trạng thái luôn đồng bộ
 *  với sự kiện play/pause của chính audio. */
export function useMusicViewModel(url: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!url) return;
    const audio = new Audio(url);
    audio.loop = true;
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    // Thử phát ngay; nếu bị chặn thì giữ trạng thái "chưa phát"
    audio.play().catch(() => setPlaying(false));

    return () => {
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audioRef.current = null;
    };
  }, [url]);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  }, []);

  return { playing, toggle };
}
