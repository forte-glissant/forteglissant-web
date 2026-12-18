import type { ReactNode } from "react";

/**
 * Marquee CSS murni: loop tanpa putus, jeda saat hover, tepi memudar,
 * bisa dibalik arahnya. Reduced-motion: berhenti dan membungkus rapi.
 */
export function Marquee({
  children, duration = 40, reverse = false, className = "",
}: { children: ReactNode; duration?: number; reverse?: boolean; className?: string }) {
  const group = "mq-group flex shrink-0 items-center gap-4 pr-4";
  return (
    <div className={`mq ${className}`} style={{ ["--mq-dur" as string]: `${duration}s` }}>
      <div className={`mq-track ${reverse ? "mq-reverse" : ""}`}>
        <div className={group}>{children}</div>
        <div className={`${group} mq-copy`} aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
