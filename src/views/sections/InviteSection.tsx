import type { EventInfo } from "@/models/invitation.model";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { TornEdge } from "../components/TornEdge";
import { BouncingPin } from "../components/BouncingPin";
import { MapButton } from "../components/MapButton";

export function InviteSection({ event }: { event: EventInfo }) {
  return (
    <section className="relative z-[2] px-[18px] pt-[46px]">
      <Reveal className="relative bg-paper px-[18px] pt-[38px] pb-[34px] text-center shadow-[0_8px_22px_rgba(62,7,16,.10)]">
        <div className="pointer-events-none absolute inset-x-2.5 inset-y-3 rounded-md border border-gold/45" />

        <TornEdge
          height={30}
          layers={[{ top: 14, amp: 12, seed: TORN_SEEDS.inviteTop, fill: "#fffaf6" }]}
          className="pointer-events-none absolute inset-x-0 -top-[29px] h-[30px]"
          svgClassName="drop-shadow-[0_-3px_4px_rgba(62,7,16,.10)]"
        />
        <TornEdge
          height={30}
          layers={[{ top: 14, amp: 12, seed: TORN_SEEDS.inviteBottom, fill: "#fffaf6" }]}
          className="pointer-events-none absolute inset-x-0 -bottom-[29px] h-[30px]"
          svgClassName="-scale-y-100 drop-shadow-[0_-4px_6px_rgba(62,7,16,.16)]"
        />

        <h2 className="font-script text-[52px] leading-none font-normal text-wine">Thân mời</h2>
        <div className="mt-4 text-lg font-semibold tracking-[1.5px] text-ink">{event.timeLabel}</div>

        <div className="mt-[18px] grid grid-cols-[1fr_auto_1fr] items-center gap-1.5">
          <div className="border-y border-gold/55 py-1.5 text-[17px] font-semibold tracking-[1px]">
            {event.monthLabel}
          </div>
          <div className="px-2 text-[64px] leading-none font-bold text-wine">{event.dayLabel}</div>
          <div className="border-y border-gold/55 py-1.5 text-[17px] font-semibold tracking-[1px]">
            {event.yearLabel}
          </div>
        </div>

        <div className="mt-6 text-sm font-semibold tracking-[3px] text-muted">TẠI ĐIỂM</div>
        <div className="mt-3 text-[17px] leading-[1.4] font-bold tracking-[1.5px] text-wine uppercase">
          {event.venueLines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
        <div className="mt-1 text-sm text-muted italic">{event.address}</div>

        <BouncingPin />
        <MapButton href={event.mapUrl} />
      </Reveal>
    </section>
  );
}
