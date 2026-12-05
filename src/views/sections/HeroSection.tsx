import Image from "next/image";
import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { Sash } from "../components/Sash";
import { TornEdge } from "../components/TornEdge";
import { CoverImage } from "../components/CoverImage";
import { Typewriter } from "../components/Typewriter";

export function HeroSection({ vm }: { vm: InvitationViewModel }) {
  const { graduate, event } = vm;

  return (
    <section className="relative flex h-svh min-h-[620px] flex-col px-[18px] pb-4">
      <header className="relative z-[4] -mx-[18px] flex h-[42px] items-center justify-between border-b border-gold bg-wine-dark px-5 font-soft text-[11px] font-bold tracking-[3px] whitespace-nowrap text-gold-soft">
        <span>
          <span className="mr-2 text-gold">✦</span>THƯ MỜI TỐT NGHIỆP
        </span>
        <span className="rounded-full border border-gold-soft/50 px-2.5 py-[3px] tracking-[2px]">
          {event.headerDate}
        </span>
      </header>

      <Sash name={graduate.name} lines={vm.sashLines} />

      <div className="pt-5 pl-[118px] text-center">
        <Reveal delay={0.12} className="flex items-center justify-center">
          <div className="relative aspect-[823/242] w-[min(230px,100%)]">
            <Image
              src={graduate.logo.src}
              alt={graduate.logo.alt}
              fill
              sizes="230px"
              priority
              className="object-contain"
            />
          </div>
        </Reveal>
        <Reveal
          delay={0.24}
          className="mt-[18px] text-[clamp(25px,7.4vw,35px)] leading-none font-bold tracking-[2px] whitespace-nowrap text-wine"
        >
          {vm.heroTitle}
        </Reveal>
        <Reveal
          delay={0.36}
          className="mt-1 font-script text-[clamp(26px,8vw,34px)] whitespace-nowrap text-wine"
        >
          {vm.heroSubtitle}
        </Reveal>
        <Reveal
          delay={0.48}
          className="mt-[22px] text-[13px] leading-[1.7] font-semibold tracking-[3px] text-muted"
        >
          {vm.heroInfoLines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </Reveal>
      </div>

      <Reveal
        variant="zoom"
        delay={0.6}
        className="relative mt-3 min-h-0 flex-1 overflow-hidden rounded-[22px] bg-blush shadow-[0_14px_34px_rgba(62,7,16,.22),0_0_0_1px_rgba(184,147,90,.35)] md:mx-auto md:w-full md:max-w-[460px]"
      >
        <CoverImage photo={vm.heroPhoto} priority />
        <TornEdge
          height={40}
          layers={[{ top: 20, amp: 14, seed: TORN_SEEDS.heroPhoto, fill: "#fbf4f0" }]}
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[2] h-[38px]"
          svgClassName="drop-shadow-[0_-4px_6px_rgba(62,7,16,.18)]"
        />
      </Reveal>

      <Typewriter lines={vm.typingLines} />
    </section>
  );
}
