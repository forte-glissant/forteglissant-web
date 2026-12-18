import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { Cta } from "@/components/Cta";
import { Card } from "@/components/Card";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import type { SiteContent } from "@/content";
import { FluidHeading } from "@/components/FluidHeading";
import { ContentProvider, useContent } from "@/lib/content-context";

function Nav() {
  const c = useContent();
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="flex items-center gap-1 rounded-full border border-line bg-[#101217]/30 py-2 pl-6 pr-2 backdrop-blur-xl md:gap-3">
        <a href="#top" className="mr-2 whitespace-nowrap text-lg font-semibold text-strong">Forte Glissant</a>
        <div className="hidden items-center gap-6 lg:flex">
          {c.nav.map((n) => (
            <a key={n.href} href={n.href} className="whitespace-nowrap text-lg text-dim transition-colors hover:text-strong">
              {n.label}
            </a>
          ))}
        </div>
        <Cta label="Get In Touch" href="#contact" />
      </nav>
    </header>
  );
}

function Hero() {
  const c = useContent();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "22%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "-30%"]);
  const textY = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["0%", "40%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative isolate flex min-h-[100svh] items-center overflow-hidden">
      <motion.div style={{ y: glowY }} className="pointer-events-none absolute left-1/2 top-1/4 -z-30 h-[70vh] w-[70vw] -translate-x-1/2 rounded-full bg-action/20 blur-[140px]" />
      <motion.img
        src="/img/fg-portrait-hq.webp"
        alt=""
        style={{ y: portraitY }}
        className="absolute -right-[20%] top-0 -z-20 h-[110%] w-[120%] object-cover object-[70%_20%] opacity-60 [mask-image:linear-gradient(to_right,transparent,black_45%)] md:right-0 md:w-[65%] md:opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/60 via-bg/40 to-bg" />
      <motion.div style={{ y: textY, opacity: fade }} className="mx-auto w-full max-w-[1320px] px-6 pb-28 pt-28 md:px-10 md:pb-0">
        <p className="text-xl text-muted md:text-2xl">{c.profile.role}</p>
        <FluidHeading
          text={c.profile.title}
          className="mt-4 max-w-[866px] text-[clamp(40px,5.8vw,84px)] font-semibold leading-[1.08] tracking-tight"
        />
        <p className="mt-6 max-w-[519px] text-[15px] leading-relaxed text-dim">{c.profile.lede}</p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Cta label="Get In Touch" href="#contact" />
        </div>
      </motion.div>
      <div className="absolute bottom-8 left-6 flex items-center gap-3 text-base text-dim md:left-10">
        Scroll To Explore <span className="h-px w-14 bg-line" />
      </div>
    </section>
  );
}

function Impact() {
  const c = useContent();
  return (
    <Section title={c.impact.title} lede={c.impact.lede} bordered center>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {c.impact.items.map((m, i) => (
          <Reveal key={m.label} delay={i * 0.08} className="h-full">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-raised/60 to-transparent p-7">
              <p className="bg-gradient-to-r from-[#2960ef] to-[#37fc75] bg-clip-text text-5xl font-semibold tracking-tight text-transparent md:text-6xl">{m.value}</p>
              <div>
                <p className="text-lg leading-snug text-text">{m.label}</p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-[#2960ef] to-[#37fc75]"
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Statement() {
  const c = useContent();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 25%"] });
  return (
    <section ref={ref} className="mx-auto w-full max-w-[1320px] px-6 py-24 md:px-10 md:py-40">
      <div className="space-y-4">
        {c.statement.map((line, i) => (
          <StatementLine key={line} line={line} i={i} total={c.statement.length} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}

function StatementLine({ line, i, total, progress }: { line: string; i: number; total: number; progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const start = (i / total) * 0.7;
  const opacity = useTransform(progress, [start, start + 0.25], [0.18, 1]);
  return (
    <motion.h2 style={{ opacity }} className="text-3xl font-semibold leading-tight tracking-tight md:text-6xl bg-gradient-to-r from-action to-[#37fc75] bg-clip-text text-transparent">
      {line}
    </motion.h2>
  );
}

function Disciplines() {
  const c = useContent();
  return (
    <Section title={c.disciplines.title} lede={c.disciplines.lede} bordered>
      <div className="grid gap-5 md:grid-cols-2">
        {c.disciplines.items.map((d, i) => (
          <Reveal key={d.title} from="scale" delay={i * 0.08} className="h-full">
            <Card index={String(i + 1).padStart(2, "0")} title={d.title} text={d.text} tools={d.tools} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function WorkCard({ item }: { item: SiteContent["work"]["items"][number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  return (
    <figure>
      <div ref={ref} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
        <motion.img src={item.img} alt={item.name} loading="lazy" style={{ y, scale: 1.18 }} className="h-full w-full object-cover" />
      </div>
      <figcaption className="mt-4">
        <h3 className="text-2xl font-semibold text-strong md:text-3xl">{item.name}</h3>
        <p className="mt-1 text-lg text-muted">{item.meta}</p>
      </figcaption>
    </figure>
  );
}

function Work() {
  const c = useContent();
  return (
    <Section id="work" title={c.work.title} lede={c.work.lede}>
      <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        {c.work.items.map((w, i) => (
          <Reveal key={w.name} delay={(i % 2) * 0.1}>
            <WorkCard item={w} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Experience() {
  const c = useContent();
  return (
    <Section id="experience" title={c.experience.title} lede={c.experience.lede} bordered>
      <div>
        {c.experience.items.map((r) => (
          <Reveal key={r.role + r.years}>
            <div className="grid gap-3 border-t border-line py-9 md:grid-cols-[220px_1fr] md:gap-10">
              <p className="text-lg text-cyan">{r.years}</p>
              <div>
                <h3 className="text-2xl font-semibold text-strong md:text-3xl">{r.role}</h3>
                <p className="mt-1 text-lg text-mint">{r.org}</p>
                <p className="mt-3 max-w-3xl text-xl leading-relaxed text-muted">{r.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Ai() {
  const c = useContent();
  return (
    <Section id="ai" title={c.ai.title} lede={c.ai.lede}>
      <p className="mb-[50px] max-w-[1050px] bg-gradient-to-r from-cyan/80 to-[#37fc75] bg-clip-text text-2xl font-semibold leading-snug text-transparent md:text-[30px]">{c.ai.note}</p>
      <div className="grid gap-5 md:grid-cols-2">
        {c.ai.items.map((a, i) => (
          <Reveal key={a.title} from="right" delay={i * 0.08} className="h-full">
            <Card title={a.title} text={a.text} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function Credentials() {
  const c = useContent();
  return (
    <Section id="credentials" title={c.credentials.title} bordered>
      <div className="grid gap-4 md:grid-cols-2">
        {c.credentials.items.map((a, i) => (
          <Reveal key={a.title} delay={(i % 2) * 0.06} className="h-full">
            <Card title={a.title} text={a.text} className="p-6" textClassName={i % 2 === 0 ? "text-mint/80" : "text-cyan"} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/** Pisahkan di koma, kecuali koma di dalam tanda kurung. */
const splitSkills = (t: string) => t.split(/,\s*(?![^()]*\))/).map((x) => x.trim()).filter(Boolean);

function Skills() {
  const c = useContent();
  return (
    <Section id="skills" title={c.skills.title} bordered>
      <div className="space-y-14 md:space-y-16">
        {c.skills.items.map((g, gi) => {
          const tags = splitSkills(g.text);
          const reps = Math.max(1, Math.ceil(8 / tags.length));
          const list = Array.from({ length: reps }, () => tags).flat();
          return (
            <Reveal key={g.title}>
              <h3 className="text-center text-3xl font-semibold tracking-tight text-strong md:text-4xl">{g.title}</h3>
              <Marquee className="mt-6" duration={Math.max(28, list.length * 4.5)} reverse={gi % 2 === 1}>
                {list.map((t, i) => (
                  <span
                    key={t + i}
                    className="flex items-center gap-3 whitespace-nowrap rounded-full bg-gradient-to-br from-raised/70 to-transparent px-6 py-3 text-lg text-text"
                  >
                    <span className={`size-2 rounded-full ${i % 2 === 0 ? "bg-mint" : "bg-cyan"}`} />
                    {t}
                  </span>
                ))}
              </Marquee>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

function Contact() {
  const c = useContent();
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute right-[10%] top-1/2 -z-10 h-[60vh] w-[50vw] -translate-y-1/2 rounded-full bg-action/15 blur-[140px]" />
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-12 px-6 py-24 md:px-10 md:py-40 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col items-start gap-8">
          <Reveal from="scale">
            <h2 className="text-5xl font-semibold tracking-tight text-strong md:text-7xl xl:text-8xl">{c.contact.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-xl text-muted md:text-2xl">{c.contact.lede}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-6">
              <Cta label="Connect On LinkedIn" href={c.profile.linkedin} external />
              <a href="#top" className="text-lg text-muted transition-colors hover:text-strong">Back To Top</a>
            </div>
          </Reveal>
        </div>
        <Reveal from="right" delay={0.15} className="hidden lg:block">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-3xl border border-line">
            <img
              src="/img/fg-portrait-hq.webp"
              alt="Forte Glissant"
              loading="lazy"
              className="h-full w-full object-cover object-[70%_20%] opacity-90"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <ContentProvider>
      <Nav />
      <main>
        <Hero />
        <Impact />
        <Statement />
        <Disciplines />
        <Work />
        <Experience />
        <Ai />
        <Credentials />
        <Skills />
        <Contact />
      </main>
      <footer className="border-t border-rule px-6 py-10 text-center text-base text-cyan md:px-10">
        © 2026 Forte Glissant. All rights reserved.
      </footer>
    </ContentProvider>
  );
}
