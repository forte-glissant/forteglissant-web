# forteglissant-web

Landing page portfolio: Vite + React + TypeScript + Tailwind v4 + motion.
Struktur shadcn (`components.json`, `@/components/ui`).

- `npm run dev`     — dev server
- `npm run build`   — type-check + build ke `dist/`
- Konten: `src/content.ts` (tahap berikut: ambil dari WordPress REST API)
- Tombol: `src/components/ui/liquid-metal-button.tsx` (`@paper-design/shaders` 0.0.84)

Deploy: Cloudflare Pages (build `npm run build`, output `dist`). Belum dideploy.
