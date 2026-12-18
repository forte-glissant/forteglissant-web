import { cn } from "@/lib/utils";

export function Card({ title, text, index, tools, className }: { title: string; text: string; index?: string; tools?: string; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-3 rounded-2xl border border-line bg-gradient-to-b from-raised/60 to-surface p-7 transition-colors hover:border-action/40",
        className,
      )}
    >
      {index && <span className="text-lg font-semibold tabular-nums text-action">{index}</span>}
      <h3 className="text-2xl font-semibold leading-tight text-strong md:text-[28px]">{title}</h3>
      <p className="text-lg leading-relaxed text-muted">{text}</p>
      {tools && <p className="mt-auto pt-3 text-base text-text/80">{tools}</p>}
    </div>
  );
}
