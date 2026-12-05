/* SERVICE – logic thuần tính thời gian còn lại, dễ test */

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
}

export const ZERO_TIME_LEFT: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0, isOver: false };

export function getTimeLeft(targetMs: number, nowMs: number = Date.now()): TimeLeft {
  let diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / 864e5);
  diff -= days * 864e5;
  const hours = Math.floor(diff / 36e5);
  diff -= hours * 36e5;
  const minutes = Math.floor(diff / 6e4);
  diff -= minutes * 6e4;
  const seconds = Math.floor(diff / 1e3);
  return { days, hours, minutes, seconds, isOver: targetMs <= nowMs };
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
