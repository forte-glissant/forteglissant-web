import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({ id, title, lede, children }: { id?: string; title: string; lede?: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-[1320px] px-6 py-24 md:px-10 md:py-32">
      <Reveal from="left">
        <h2 className="text-4xl font-semibold tracking-tight text-strong md:text-6xl">{title}</h2>
      </Reveal>
      {lede && (
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted md:text-2xl">{lede}</p>
        </Reveal>
      )}
      <div className="mt-12">{children}</div>
    </section>
  );
}
