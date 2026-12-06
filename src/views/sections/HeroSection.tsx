import Image from "next/image";
import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { Sash } from "../components/Sash";
import { CoverImage } from "../components/CoverImage";

/* Layout theo mẫu (giữ nguyên màu và tiêu đề của thương hiệu):
 * - Khối tiêu đề căn giữa phía trên, không có thanh header.
 * - Ảnh bo góc full-width chiếm phần còn lại của màn hình.
 * - Băng rôn tên đè ở góc trên-trái. */
export function HeroSection({ vm }: { vm: InvitationViewModel }) {
  const { graduate } = vm;

  return (
    <section className="relative flex h-svh min-h-[620px] flex-col bg-[#fbf4f0] px-[18px] pt-6 pb-[18px]">
      <Sash
        name={graduate.name}
        lines={vm.sashLines}
        className="top-4 left-3 h-[400px] w-[64px] md:top-[42px] md:left-5 md:h-[450px] md:w-[104px]"
      />

      {/* Trên mobile chừa lề trái cho băng rôn để logo và tiêu đề không bị đè */}
      <div className="shrink-0 pl-[84px] text-center md:pl-0">
        <Reveal delay={0.12} className="flex items-center justify-center">
          <div className="relative aspect-[823/242] w-[min(200px,70%)]">
            <Image
              src={graduate.logo.src}
              alt={graduate.logo.alt}
              fill
              sizes="200px"
              priority
              className="object-contain"
            />
          </div>
        </Reveal>
        <Reveal
          delay={0.24}
          className="mt-4 text-[clamp(26px,7.6vw,34px)] leading-none font-bold tracking-[3px] whitespace-nowrap text-wine"
        >
          {vm.heroTitle}
        </Reveal>
        <Reveal
          delay={0.36}
          className="mt-1 font-script text-[clamp(26px,8vw,34px)] leading-none whitespace-nowrap text-wine"
        >
          {vm.heroSubtitle}
        </Reveal>
        <Reveal
          delay={0.48}
          className="mt-3 text-[12px] leading-[1.7] font-semibold tracking-[3px] text-muted"
        >
          {vm.heroInfoLines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </Reveal>
      </div>

      {/* Ảnh full-width bo góc, chiếm phần còn lại của màn hình */}
      <Reveal
        variant="zoom"
        delay={0.6}
        className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-[24px] bg-blush shadow-[0_14px_34px_rgba(62,7,16,.18)]"
      >
        <CoverImage photo={vm.heroPhoto} priority />
      </Reveal>
    </section>
  );
}
