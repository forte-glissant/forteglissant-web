import { useEffect, useRef } from "react";

/**
 * Judul outline dengan "jejak cair": kursor melukis mask yang memudar pelan,
 * warna gradien hanya tampak di dalam huruf (tepinya terpecah warna), dan saat
 * diam sebuah pita gradien menyapu kata-katanya. <h1> asli tetap ada untuk
 * SEO/aksesibilitas; canvas hanya overlay dekoratif.
 */
const PAD = 56;
const FROM = "#2960ef";
const TO = "#18e84f";

export function FluidHeading({ text, className = "" }: { text: string; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const h1 = h1Ref.current!;
    const canvas = canvasRef.current!;
    const main = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!main) {
      h1.dataset.static = "true";
      return;
    }

    const make = () => document.createElement("canvas");
    const T = make(), Tc = make(), Tm = make(), M = make(), A = make(), B = make();
    const all = [canvas, T, Tc, Tm, M, A, B];
    const c = Object.fromEntries(
      [["T", T], ["Tc", Tc], ["Tm", Tm], ["M", M], ["A", A], ["B", B]].map(([k, v]) => [k as string, (v as HTMLCanvasElement).getContext("2d")!]),
    );
    const hasSpacing = "letterSpacing" in main;
    h1.style.letterSpacing = hasSpacing ? "-0.02em" : "0";

    let W = 0, H = 0, fs = 0, dpr = 1, textW = 0;
    let running = false, raf = 0, visible = true;
    let last: [number, number] | null = null;

    const drawLines = (ctx: CanvasRenderingContext2D, fill: string | CanvasGradient, lines: { s: string; x: number; y: number }[], font: string) => {
      ctx.save();
      ctx.font = font;
      if (hasSpacing) (ctx as unknown as { letterSpacing: string }).letterSpacing = `${-0.02 * fs}px`;
      ctx.textBaseline = "alphabetic";
      ctx.fillStyle = fill;
      for (const l of lines) ctx.fillText(l.s, l.x, l.y);
      ctx.restore();
    };

    const layout = () => {
      const r = h1.getBoundingClientRect();
      if (!r.width) return;
      const cs = getComputedStyle(h1);
      fs = parseFloat(cs.fontSize);
      dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2);
      W = Math.ceil(r.width + PAD * 2);
      H = Math.ceil(r.height + PAD * 2);
      textW = r.width;
      canvas.style.cssText = `position:absolute;left:${-PAD}px;top:${-PAD}px;width:${W}px;height:${H}px;pointer-events:none`;
      for (const cv of all) {
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      for (const ctx of [main, ...Object.values(c)]) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const font = `${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      main.font = font;
      const ascent = main.measureText("Hg").fontBoundingBoxAscent || fs * 0.95;

      // Kelompokkan kata per baris dari posisi aslinya di DOM.
      const rows = new Map<number, { s: string[]; x: number; y: number }>();
      h1.querySelectorAll<HTMLElement>("span[data-w]").forEach((el) => {
        const b = el.getBoundingClientRect();
        const key = Math.round(b.top);
        const row = rows.get(key) ?? { s: [], x: b.left - r.left + PAD, y: b.top - r.top + PAD + ascent };
        row.s.push((el.textContent ?? "").trim());
        rows.set(key, row);
      });
      const lines = [...rows.values()].map((v) => ({ s: v.s.join(" "), x: v.x, y: v.y }));

      const g = c.T.createLinearGradient(PAD, 0, PAD + textW, 0);
      g.addColorStop(0, FROM);
      g.addColorStop(1, TO);
      for (const k of ["T", "Tc", "Tm"] as const) c[k].clearRect(0, 0, W, H);
      drawLines(c.T, g, lines, font);
      drawLines(c.Tc, "#19e3ff", lines, font);
      drawLines(c.Tm, "#ff3d9a", lines, font);
      c.M.clearRect(0, 0, W, H);
    };

    const stamp = (x: number, y: number, rad: number) => {
      const g = c.M.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, "rgba(0,0,0,0.95)");
      g.addColorStop(0.55, "rgba(0,0,0,0.5)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      c.M.globalCompositeOperation = "source-over";
      c.M.fillStyle = g;
      c.M.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    };

    const onMove = (e: PointerEvent) => {
      if (!W) return;
      const b = wrap.getBoundingClientRect();
      const x = e.clientX - b.left + PAD;
      const y = e.clientY - b.top + PAD;
      if (x < -160 || y < -160 || x > W + 160 || y > H + 160) {
        last = null;
        return;
      }
      const rad = Math.max(70, fs * 0.9);
      if (last) {
        const d = Math.hypot(x - last[0], y - last[1]);
        const n = Math.max(1, Math.ceil(d / (rad * 0.25)));
        for (let i = 1; i <= n; i++) stamp(last[0] + ((x - last[0]) * i) / n, last[1] + ((y - last[1]) * i) / n, rad);
      } else stamp(x, y, rad);
      last = [x, y];
    };

    const frame = (t: number) => {
      raf = 0;
      if (!running) return;
      // Jejak memudar pelan, menyerupai cairan yang mengendap.
      c.M.globalCompositeOperation = "destination-out";
      c.M.fillStyle = "rgba(0,0,0,0.035)";
      c.M.fillRect(0, 0, W, H);

      // Lapisan diam: pita gradien menyapu antara outline dan isi.
      const a = c.A;
      a.globalCompositeOperation = "source-over";
      a.clearRect(0, 0, W, H);
      a.drawImage(T, 0, 0, W, H);
      const p = reduce ? 0.5 : (t / 9000) % 1;
      const bw = W * 0.45;
      const bx = -bw + p * (W + bw * 2);
      const gr = a.createLinearGradient(bx, 0, bx + bw, 0);
      gr.addColorStop(0, "rgba(0,0,0,0)");
      gr.addColorStop(0.5, "rgba(0,0,0,0.85)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      a.globalCompositeOperation = "destination-in";
      a.fillStyle = gr;
      a.fillRect(0, 0, W, H);

      // Lapisan kursor: tepi terpecah warna, tampak hanya di dalam huruf & jejak.
      const b = c.B;
      const ab = Math.max(1.5, fs * 0.022);
      b.globalCompositeOperation = "source-over";
      b.clearRect(0, 0, W, H);
      b.globalAlpha = 0.9;
      b.drawImage(Tc, -ab, 0, W, H);
      b.drawImage(Tm, ab, 0, W, H);
      b.globalAlpha = 1;
      b.drawImage(T, 0, 0, W, H);
      b.globalCompositeOperation = "destination-in";
      b.filter = "blur(7px)";
      b.drawImage(M, 0, 0, W, H);
      b.filter = "none";

      main.clearRect(0, 0, W, H);
      main.globalAlpha = 0.9;
      main.drawImage(A, 0, 0, W, H);
      main.globalAlpha = 1;
      main.drawImage(B, 0, 0, W, H);
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || !visible || !W) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const relayout = () => {
      layout();
      start();
    };
    const ro = new ResizeObserver(relayout);
    ro.observe(h1);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(wrap);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.fonts.ready.then(relayout);
    h1.dataset.fluid = "true";

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      delete h1.dataset.fluid;
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="relative">
      <h1 ref={h1Ref} className={`fluid-h1 ${className}`} aria-label={text}>
        {text.split(" ").map((w, i, arr) => (
          <span key={i} data-w aria-hidden="true">
            {w}
            {i < arr.length - 1 ? " " : ""}
          </span>
        ))}
      </h1>
      <canvas ref={canvasRef} aria-hidden="true" />
    </div>
  );
}
