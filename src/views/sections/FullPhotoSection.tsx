import type { Photo } from "@/models/invitation.model";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { CoverImage } from "../components/CoverImage";
import { TornEdge } from "../components/TornEdge";

export function FullPhotoSection({ photo }: { photo: Photo }) {
  return (
    <>
      <Reveal className="relative z-[1] -mt-[60px] aspect-[3/4] bg-blush md:aspect-auto md:h-[clamp(480px,70vh,640px)]">
        <CoverImage photo={photo} />
      </Reveal>
      <TornEdge
        height={70}
        layers={[{ top: 18, amp: 16, seed: TORN_SEEDS.fullPhoto, fill: "#fbf4f0" }]}
        className="relative z-[2] -mt-[46px] h-[70px]"
        svgClassName="drop-shadow-[0_-4px_6px_rgba(62,7,16,.14)]"
      />
    </>
  );
}
