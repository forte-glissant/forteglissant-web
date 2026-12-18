import { LiquidMetalButton } from "@/components/ui/liquid-metal-button";

// Tombol liquid metal yang berperilaku seperti tautan.
export function Cta({ label, href, external }: { label: string; href: string; external?: boolean }) {
  const width = Math.max(142, Math.round(label.length * 9 + 56));
  return (
    <LiquidMetalButton
      label={label}
      width={width}
      onClick={() => {
        if (external) window.open(href, "_blank", "noopener");
        else if (href.startsWith("#")) {
          document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
        } else window.location.href = href;
      }}
    />
  );
}
