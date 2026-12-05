import type { Photo } from "@/models/invitation.model";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { CoverImage } from "../components/CoverImage";
import { TornEdge } from "../components/TornEdge";

interface YouthSectionProps {
  filmLabel: string;
  filmLoop: Photo[];
  photo: Photo;
  title: string;
}

/** Phần "Thanh Xuân": cuộn phim chạy + ảnh lớn */
export function YouthSection({ filmLabel, filmLoop, photo, title }: YouthSectionProps) {
  return (
    <section className="relative -mt-2.5">
      <div className="relative grid h-[560px] grid-cols-[30%_70%]">
        <div className="relative overflow-hidden bg-film pt-3.5 pr-4 pl-5">
          <div className="absolute inset-y-0 left-[5px] z-[2] w-2 film-holes" />
          <div className="absolute inset-y-0 right-1 z-[2] w-2 film-holes" />
          <div className="absolute top-10 -left-[3px] z-[3] rotate-180 text-[8px] font-bold tracking-[1px] text-gold-soft writing-vertical">
            {filmLabel}
          </div>

          <div className="flex animate-film-roll flex-col gap-3">
            {filmLoop.map((p, i) => (
              <div
                key={i}
                className="relative aspect-[3/4] w-full border-2 border-film-edge bg-film-edge"
              >
                <CoverImage photo={p} sizes="144px" />
              </div>
            ))}
          </div>
        </div>

        <Reveal variant="right" className="relative h-full bg-blush">
          <CoverImage photo={photo} sizes="336px" />
        </Reveal>
      </div>

      <TornEdge
        height={250}
        layers={[
          { top: 40, amp: 30, seed: TORN_SEEDS.youthBack, fill: "#efe0db" },
          { top: 62, amp: 22, seed: TORN_SEEDS.youthFront, fill: "#fdf8f5" },
        ]}
        className="absolute inset-x-0 -bottom-10 z-[3] h-[250px]"
        svgClassName="drop-shadow-[0_-6px_10px_rgba(62,7,16,.2)]"
      />

      <Reveal className="absolute right-[26px] bottom-[108px] z-[4] font-script text-[66px] leading-none text-wine">
        {title}
      </Reveal>
    </section>
  );
}
