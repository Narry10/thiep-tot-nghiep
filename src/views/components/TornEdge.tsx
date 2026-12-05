import { createTornPath } from "@/services/torn-edge.service";

export interface TornLayer {
  top: number;
  amp: number;
  seed: number;
  fill: string;
}

interface TornEdgeProps {
  width?: number;
  height: number;
  layers: TornLayer[];
  className?: string;
  svgClassName?: string;
}

/** Mép giấy xé (SVG) – render sẵn trên server */
export function TornEdge({ width = 480, height, layers, className, svgClassName }: TornEdgeProps) {
  return (
    <div aria-hidden className={className}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className={`block size-full ${svgClassName ?? ""}`}
      >
        {layers.map((l, i) => (
          <path key={i} fill={l.fill} d={createTornPath({ width, height, ...l })} />
        ))}
      </svg>
    </div>
  );
}
