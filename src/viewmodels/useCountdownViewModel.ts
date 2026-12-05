"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getTimeLeft, pad2, ZERO_TIME_LEFT } from "@/services/countdown.service";

/* Đồng hồ dùng chung: tick mỗi giây, snapshot là số giây hiện tại */
const subscribeClock = (onTick: () => void) => {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
};
const getClock = () => Math.floor(Date.now() / 1000);
const getServerClock = () => null;

export interface CountdownCell {
  key: "d" | "h" | "m" | "s";
  label: string;
  value: string;
}

export function useCountdownViewModel(isoDate: string) {
  const target = useMemo(() => new Date(isoDate).getTime(), [isoDate]);
  const nowSec = useSyncExternalStore(subscribeClock, getClock, getServerClock);

  const timeLeft = nowSec === null ? ZERO_TIME_LEFT : getTimeLeft(target, nowSec * 1000);

  const cells: CountdownCell[] = [
    { key: "d", label: "NGÀY", value: String(timeLeft.days) },
    { key: "h", label: "GIỜ", value: pad2(timeLeft.hours) },
    { key: "m", label: "PHÚT", value: pad2(timeLeft.minutes) },
    { key: "s", label: "GIÂY", value: pad2(timeLeft.seconds) },
  ];

  return { cells, isOver: timeLeft.isOver };
}
