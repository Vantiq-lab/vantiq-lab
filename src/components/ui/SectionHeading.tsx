import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Eyebrow } from "./Eyebrow";

/**
 * Editorial section header: a label in the left rail, with the heading and
 * optional intro beside it on wide screens.
 */
export function SectionHeading({
  label,
  title,
  intro,
  id,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** id for the heading, used by the section's aria-labelledby. */
  id: string;
}) {
  return (
    <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
      <Reveal className="lg:col-span-3 lg:pt-3">
        <Eyebrow>{label}</Eyebrow>
      </Reveal>
      <div className="lg:col-span-9">
        <Reveal delay={60}>
          <h2 id={id} className="max-w-[18ch] text-display-lg">
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={140}>
            <p className="mt-6 max-w-[54ch] text-body-lg lg:mt-8">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
