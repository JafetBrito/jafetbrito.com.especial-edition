/**
 * Vortex — swirling flow-field particle background (Aceternity "vortex" style).
 * Sits BEHIND content, on top of the purple aurora (which is untouched).
 * Desktop only (skipped on touch / reduced-motion) for performance.
 */
import { useEffect, useRef } from "react";

const COLORS = ["#22d3ee", "#a78bfa", "#38bdf8", "#e879f9", "#ffffff"];

export default function Vortex() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const COUNT = isTouch ? 70 : 220;
    const parts = Array.from({ length: COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      s: Math.random() * 1.8 + 0.8,
      life: Math.random() * 200,
    }));

    let t = 0;
    let raf: number;

    // Cheap flow-field angle (pseudo-noise) — gives the swirling vortex feel
    const angleAt = (x: number, y: number) =>
      (Math.sin(x * 0.0016 + t) + Math.cos(y * 0.0016 - t) + Math.sin((x + y) * 0.001 + t * 0.5)) * Math.PI;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += 0.0018;

      // Fade old trails WITHOUT painting an opaque background (keeps aurora visible)
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.10)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      for (const p of parts) {
        const a = angleAt(p.x, p.y);
        p.x += Math.cos(a) * 1.0;
        p.y += Math.sin(a) * 1.0;
        p.life--;

        if (p.life < 0 || p.x < 0 || p.x > w || p.y < 0 || p.y > h) {
          p.x = Math.random() * w;
          p.y = Math.random() * h;
          p.life = Math.random() * 200 + 50;
        }

        ctx.beginPath();
        ctx.fillStyle = p.c;
        ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    draw();

    const onResize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
    window.addEventListener("resize", onResize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onResize); };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-90" />;
}
