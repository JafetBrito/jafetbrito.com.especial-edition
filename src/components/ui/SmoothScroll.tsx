/**
 * SmoothScroll — Lenis-powered buttery scroll (the "Awwwards fluid" feel).
 * Wraps the whole app. Respects prefers-reduced-motion.
 */
import { ReactLenis } from "lenis/react";
import { type ReactNode } from "react";

interface Props { children: ReactNode }

export default function SmoothScroll({ children }: Props) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduced) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,        // lower = smoother/heavier momentum
        duration: 1.3,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
      }}
    >
      {children}
    </ReactLenis>
  );
}
