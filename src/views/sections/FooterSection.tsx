import { Fragment } from "react";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { TornEdge } from "../components/TornEdge";

interface FooterSectionProps {
  messages: string[];
  groups: number[];
}

/** Dải chữ chạy cuối thiệp */
export function FooterSection({ messages, groups }: FooterSectionProps) {
  return (
    <>
      <TornEdge
        height={40}
        layers={[{ top: 16, amp: 14, seed: TORN_SEEDS.footer, fill: "#3e0710" }]}
        className="pointer-events-none relative z-[3] -mb-px h-[30px]"
        svgClassName="drop-shadow-[0_-4px_6px_rgba(62,7,16,.13)]"
      />
      <footer className="relative z-[5] overflow-hidden bg-wine-dark py-[13px] whitespace-nowrap text-gold-soft">
        <div className="inline-flex animate-marquee text-[13px] font-semibold tracking-[.5px]">
          {groups.map((g) => (
            <span key={g} aria-hidden={g > 0} className="inline-flex items-center gap-7 pr-7">
              {messages.map((m, i) => (
                <Fragment key={i}>
                  <span>{m}</span>
                  <b className="rounded border border-gold-soft/50 px-2 py-px font-semibold">
                    {i % 2 === 0 ? "♡" : "✦"}
                  </b>
                </Fragment>
              ))}
            </span>
          ))}
        </div>
      </footer>
    </>
  );
}
