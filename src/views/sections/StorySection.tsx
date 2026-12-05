import type { Story } from "@/models/invitation.model";
import { Reveal } from "../components/Reveal";

export function StorySection({ story }: { story: Story }) {
  return (
    <section className="relative z-[2] px-[22px] pt-[70px] pb-[30px]">
      <Reveal className="rounded-[22px] bg-paper px-[26px] py-9 shadow-[0_18px_40px_rgba(62,7,16,.12),0_2px_6px_rgba(62,7,16,.06)] md:px-12 md:py-12">
        <h3 className="text-center font-script text-[28px] leading-[1.25] font-normal text-balance text-wine">
          {story.title}
        </h3>

        {story.paragraphs.map((p, i) => (
          <Reveal key={i} delay={0.1 + i * 0.12}>
            <p
              className={`${i === 0 ? "mt-[18px]" : "mt-2.5"} text-justify text-[15.5px] leading-[1.75] font-medium text-ink md:text-[17px] md:leading-[1.8]`}
            >
              {p}
            </p>
          </Reveal>
        ))}

        <div className="mt-[30px] flex items-center justify-center gap-3.5">
          <span className="h-px w-[38%] bg-linear-to-r from-transparent to-gold" />
          <i className="size-2.5 rotate-45 bg-wine outline outline-offset-[3px] outline-gold" />
          <span className="h-px w-[38%] bg-linear-to-r from-gold to-transparent" />
        </div>
      </Reveal>
    </section>
  );
}
