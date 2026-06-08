import { useEffect, useRef, useState } from "react";

export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const outline = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  // Only enable the custom cursor on devices with a fine pointer (mouse).
  useEffect(() => {
    setEnabled(window.matchMedia("(pointer: fine)").matches);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let mouseX = 0, mouseY = 0;
    let outX = 0, outY = 0;
    let raf: number;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (dot.current) {
        dot.current.style.left = mouseX + "px";
        dot.current.style.top  = mouseY + "px";
      }
    };

    const animate = () => {
      outX += (mouseX - outX) * 0.12;
      outY += (mouseY - outY) * 0.12;
      if (outline.current) {
        outline.current.style.left = outX + "px";
        outline.current.style.top  = outY + "px";
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => outline.current?.classList.add("scale-150", "border-glow-cyan", "bg-white/5");
    const onLeave = () => outline.current?.classList.remove("scale-150", "border-glow-cyan", "bg-white/5");

    document.addEventListener("mousemove", onMove);
    document.querySelectorAll("a, button, [data-hover]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dot}
        className="fixed z-[9999] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-glow-cyan"
        style={{ boxShadow: "0 0 10px #22D3EE, 0 0 20px #22D3EE" }}
      />
      <div
        ref={outline}
        className="fixed z-[9998] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full border border-glow-cyan/50 transition-[width,height,border-color,background] duration-300"
      />
    </>
  );
}
