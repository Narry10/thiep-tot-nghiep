import Image from "next/image";
import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { Reveal } from "../components/Reveal";
import { Sash } from "../components/Sash";
import { CoverImage } from "../components/CoverImage";
import { Typewriter } from "../components/Typewriter";

/* Layout section 1:
 * - Thanh header đỏ đô ở trên cùng (tên thư mời + ngày).
 * - Cột chữ căn lề trái theo băng rôn, co giãn theo màn hình.
 * - Ảnh bo góc full-width chiếm phần còn lại; dòng chữ chạy đè lên đáy ảnh
 *   (có lớp tối nhẹ) để hình được hiển thị tối đa. */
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

      {/* Cột chữ: chừa lề trái bằng đúng độ rộng băng rôn (mobile 76px, md 124px) */}
      <div className="relative flex shrink-0 flex-col gap-1 pt-4 pb-1 pl-[84px] pr-[18px] md:pl-[124px]">
        <Reveal delay={0.12} className="flex flex-col items-center justify-center gap-2">
          <div className="relative aspect-[823/242] w-[clamp(72px,24vw,96px)] shrink-0">
            <Image
              src={graduate.logo.src}
              alt={graduate.logo.alt}
              fill
              sizes="96px"
              priority
              className="object-contain"
            />
          </div>
          <div className="font-soft text-[clamp(14px,4.2vw,20px)] leading-tight font-bold tracking-[1px] text-wine">
            Ngôn ngữ Hàn Quốc
          </div>
        </Reveal>
        <Reveal
          delay={0.36}
          className="self-center text-[clamp(10px,3vw,12px)] leading-none font-semibold tracking-[3px] text-muted"
        >
          K28 - 2026
        </Reveal>
        <Reveal
          delay={0.48}
          className="self-center py-1 text-center font-script text-[clamp(26px,7.4vw,40px)] leading-none whitespace-nowrap text-wine"
        >
          Mình đã tốt nghiệp
        </Reveal>
      </div>

      {/* Ảnh full-width bo góc, chiếm phần còn lại; chữ chạy đè lên đáy ảnh */}
      <Reveal
        variant="zoom"
        delay={0.6}
        className="relative mt-5 min-h-0 flex-1 overflow-hidden rounded-[24px] bg-blush"
      >
        <CoverImage photo={vm.heroPhoto} priority />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-linear-to-t from-black/55 to-transparent px-4 pt-16 pb-5">
          <Typewriter
            lines={vm.typingLines}
            className="min-h-0 text-[clamp(11px,3.2vw,14px)] tracking-[1.5px] text-paper"
          />
        </div>
      </Reveal>
    </section>
  );
}
