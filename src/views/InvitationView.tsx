import type { InvitationViewModel } from "@/viewmodels/invitation.viewmodel";
import { HeroSection } from "./sections/HeroSection";
import { InviteSection } from "./sections/InviteSection";
import { FullPhotoSection } from "./sections/FullPhotoSection";
import { YouthSection } from "./sections/YouthSection";
import { StorySection } from "./sections/StorySection";
import { AlbumSection } from "./sections/AlbumSection";
import { CountdownSection } from "./sections/CountdownSection";
import { FooterSection } from "./sections/FooterSection";
import { FloatingNav } from "./components/FloatingNav";

export function InvitationView({ vm }: { vm: InvitationViewModel }) {
  return (
    <>
      <main className="relative mx-auto max-w-[480px] overflow-hidden bg-silk md:max-w-[620px] lg:max-w-[680px]">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-silk-sheen opacity-55" />

        <HeroSection vm={vm} />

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
      <FloatingNav musicUrl={vm.musicUrl} />
    </>
  );
}
