import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { HeroSection } from "./sections/HeroSection";
import { InviteSection } from "./sections/InviteSection";
import { FullPhotoSection } from "./sections/FullPhotoSection";
import { YouthSection } from "./sections/YouthSection";
import { StorySection } from "./sections/StorySection";
import { AlbumSection } from "./sections/AlbumSection";
import { CountdownSection } from "./sections/CountdownSection";
import { FooterSection } from "./sections/FooterSection";
import { MusicButton } from "./components/MusicButton";
import { Typewriter } from "./components/Typewriter";

export function InvitationView({ vm }: { vm: InvitationViewModel }) {
  return (
    <>
      <main className="relative mx-auto max-w-[480px] overflow-hidden bg-silk md:max-w-[620px] lg:max-w-[680px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-silk-sheen opacity-55" />

        <HeroSection vm={vm} />

        {/* Dải chữ chạy giữa hai section – chiều cao cố định để hiệu ứng gõ chữ không làm vỡ bố cục */}
        <div className="relative flex h-[120px] shrink-0 items-center justify-center bg-[#fbf4f0] px-6">
          <Typewriter lines={vm.typingLines} className="mt-0 text-[17px] text-wine" />
        </div>

        <InviteSection event={vm.event} />
        <FullPhotoSection photo={vm.fullPhoto} />
        <YouthSection
          filmLabel={vm.filmLabel}
          filmLoop={vm.filmLoop}
          photo={vm.youthPhoto}
          title={vm.youthTitle}
        />
        <StorySection story={vm.story} />
        <AlbumSection photos={vm.album} />
        <CountdownSection isoDate={vm.event.isoDate} doneText={vm.countdownDoneText} />
        <FooterSection messages={vm.footerMessages} groups={vm.marqueeGroups} />
      </main>
      <MusicButton url={vm.musicUrl} />
    </>
  );
}
