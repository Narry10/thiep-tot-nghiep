"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUTO_DELAY = 3800;
const AUTO_DELAY_AFTER_TOUCH = 6000;

/** Slider album: snap giữa, tự chạy, chấm điều hướng */
export function useAlbumSliderViewModel(count: number) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(0);
  const frameRef = useRef(0);

  const [active, setActive] = useState(0);
  const [autoplay, setAutoplay] = useState({ delay: AUTO_DELAY, key: 0 });

  const setSlideRef = useCallback(
    (index: number) => (el: HTMLDivElement | null) => {
      slideRefs.current[index] = el;
    },
    [],
  );

  const goTo = useCallback(
    (index: number) => {
      const slider = sliderRef.current;
      const i = (index + count) % count;
      const slide = slideRefs.current[i];
      if (!slider || !slide) return;
      activeRef.current = i;
      slider.scrollTo({
        left: slide.offsetLeft - (slider.clientWidth - slide.offsetWidth) / 2,
        behavior: "smooth",
      });
    },
    [count],
  );

  /** Tìm slide gần tâm nhất */
  const syncActive = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const center = slider.scrollLeft + slider.clientWidth / 2;
    let best = 0;
    let bestDist = Infinity;
    slideRefs.current.forEach((s, i) => {
      if (!s) return;
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    activeRef.current = best;
    setActive(best);
  }, []);

  const onScroll = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(syncActive);
  }, [syncActive]);

  const onPointerDown = useCallback(() => {
    setAutoplay((a) => ({ delay: AUTO_DELAY_AFTER_TOUCH, key: a.key + 1 }));
  }, []);

  useEffect(() => {
    frameRef.current = requestAnimationFrame(syncActive);
    return () => cancelAnimationFrame(frameRef.current);
  }, [syncActive]);

  useEffect(() => {
    const id = setInterval(() => goTo(activeRef.current + 1), autoplay.delay);
    return () => clearInterval(id);
  }, [autoplay, goTo]);

  return { sliderRef, setSlideRef, active, goTo, onScroll, onPointerDown };
}
