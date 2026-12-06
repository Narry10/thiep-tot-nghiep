import Image from "next/image";
import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { Sash } from "../components/Sash";
import { CoverImage } from "../components/CoverImage";
import { TornEdge } from "../components/TornEdge";
import { TORN_SEEDS } from "@/viewmodels/invitation.viewmodel";

/* Layout theo mẫu (giữ nguyên màu và tiêu đề của thương hiệu):
 * - Thanh header đỏ đô ở trên cùng (tên thư mời + ngày).
 * - Khối tiêu đề căn giữa phía dưới header.
 * - Ảnh bo góc full-width chiếm phần còn lại của màn hình.
 * - Băng rôn tên đè ở góc trên-trái, bắt đầu ngay dưới header. */
export function HeroSection({ vm }: { vm: InvitationViewModel }) {
  const { graduate, event } = vm;

  return (
    <section className="relative flex h-svh min-h-[620px] flex-col bg-[#fbf4f0] px-[18px] pb-[18px]">
      <header className="relative z-[4] -mx-[18px] flex h-[42px] shrink-0 items-center justify-between border-b border-gold bg-wine-dark px-5 font-soft text-[11px] font-bold tracking-[3px] whitespace-nowrap text-gold-soft">
        <span>
          <span className="mr-2 text-gold">✦</span>THƯ MỜI TỐT NGHIỆP
        </span>
        <span className="rounded-full border border-gold-soft/50 px-2.5 py-[3px] tracking-[2px]">
          {event.headerDate}
        </span>
      </header>

      <Sash
        name={graduate.name}
        lines={vm.sashLines}
        className="top-[42px] left-[calc(0.75rem+5%)] h-[400px] w-[64px] md:top-[42px] md:left-[calc(1.25rem+5%)] md:h-[450px] md:w-[104px]"
      />

      {/* Cột chữ dùng flex: chừa lề trái bằng đúng độ rộng băng rôn (mobile 76px, md 124px) */}
      <div className="relative flex shrink-0 flex-col gap-2 pt-8 pb-6 pl-[84px] pr-[18px] md:pl-[124px]">
        {/* Hàng ngang: logo thu nhỏ + tên ngành */}
        <Reveal delay={0.12} className="flex flex-col upper items-center justify-center gap-3">
          <div className="relative aspect-[823/242] w-[96px] shrink-0">
            <Image
              src={graduate.logo.src}
              alt={graduate.logo.alt}
              fill
              sizes="96px"
              priority
              className="object-contain"
            />
          </div>
          <div className="font-soft text-[clamp(15px,4.4vw,20px)] leading-tight font-bold tracking-[1px] text-wine">
            Ngôn ngữ Hàn Quốc
          </div>
        </Reveal>
        <Reveal
          delay={0.36}
          className="self-center text-[12px] leading-none font-semibold tracking-[3px] text-muted"
        >
          K28 - 2026
        </Reveal>
        <Reveal
          delay={0.48}
          className="self-center py-5 text-center font-script text-[60px] leading-none text-wine"
        >
          Mình đã tốt nghiệp
        </Reveal>
      </div>

      {/* Ảnh full-width bo góc, chiếm phần còn lại của màn hình */}
      <Reveal
        variant="zoom"
        delay={0.6}
        className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-[24px] bg-blush"
      >
        <CoverImage photo={vm.heroPhoto} priority />
        {/* Mép giấy xé ở chân ảnh */}
        <TornEdge
          height={40}
          layers={[{ top: 20, amp: 14, seed: TORN_SEEDS.heroPhoto, fill: "#fbf4f0" }]}
          className="pointer-events-none absolute inset-x-0 -bottom-px z-[2] h-[38px]"
        />
      </Reveal>
    </section>
  );
}
