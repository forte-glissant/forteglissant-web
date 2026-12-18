import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id, title, lede, children, bordered = false, center = false,
}: { id?: string; title: string; lede?: string; children: ReactNode; bordered?: boolean; center?: boolean }) {
  return (
    <section id={id} className={bordered ? "border-y border-rule" : undefined}>
      <div className="mx-auto w-full max-w-[1320px] px-6 py-24 md:px-10 md:py-32">
        <Reveal from="left">
          <h2 className={`text-4xl font-semibold tracking-tight text-strong md:text-6xl ${center ? "text-center" : ""}`}>{title}</h2>
        </Reveal>
        {lede && (
          <Reveal delay={0.1}>
            <p className={`mt-5 text-xl leading-relaxed text-muted md:text-2xl ${center ? "mx-auto max-w-[1240px] text-center" : "max-w-3xl"}`}>{lede}</p>
          </Reveal>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
