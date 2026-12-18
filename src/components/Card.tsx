import { cn } from "@/lib/utils";

/** Kartu tanpa border: gradien diagonal yang memudar ke transparan (sesuai desain). */
export function Card({
  title, text, index, tools, className, textClassName,
}: { title: string; text: string; index?: string; tools?: string; className?: string; textClassName?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col gap-3 rounded-2xl bg-gradient-to-br from-raised/60 to-transparent p-7 transition-colors hover:from-raised/90",
        className,
      )}
    >
      {index && <span className="text-[25px] font-semibold tabular-nums text-mint">{index}</span>}
      <h3 className="text-2xl font-semibold leading-tight text-strong md:text-[28px]">{title}</h3>
      <p className={cn("text-lg leading-relaxed", textClassName ?? "text-muted")}>{text}</p>
      {tools && <p className="mt-auto pt-3 text-base text-cyan">{tools}</p>}
    </div>
  );
}
