/* SERVICE – sinh path SVG mép giấy xé (tất định theo seed để SSR = client) */

export interface TornEdgeOptions {
  width: number;
  height: number;
  /** vị trí đường xé tính từ đỉnh viewBox */
  top: number;
  /** biên độ răng cưa */
  amp: number;
  seed: number;
}

export function createTornPath({ width, height, top, amp, seed }: TornEdgeOptions): string {
  let s = seed;
  const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;

  let d = `M0 ${height} L0 ${top}`;
  for (let x = 0; x <= width; x += 6 + rand() * 10) {
    const y = top + (rand() - 0.5) * amp + Math.sin(x / 60) * amp * 0.35;
    d += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L${width} ${top} L${width} ${height} Z`;
}
