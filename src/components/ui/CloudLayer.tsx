/**
 * CloudLayer — a procedurally-generated NEBULA band that flies up and scales
 * past the camera within a scroll window (descent-through-it feel).
 * The turbulence noise is used as an alpha MASK and filled with a space-colored
 * gradient, so the clouds read as cosmic nebula rather than white smoke.
 */
import { motion, useTransform, type MotionValue } from "framer-motion";

/* Procedural wispy alpha mask via fractal noise */
function cloudMask(seed: number, freq = 0.011) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='800'>
    <filter id='c' x='-20%' y='-20%' width='140%' height='140%'>
      <feTurbulence type='fractalNoise' baseFrequency='${freq}' numOctaves='5' seed='${seed}' stitchTiles='stitch'/>
      <feColorMatrix type='matrix' values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  1.25 0 0 0 -0.42'/>
    </filter>
    <rect width='100%' height='100%' filter='url(#c)'/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

interface Props {
  progress: MotionValue<number>;
  seed: number;
  start: number;
  end: number;
  fromY: number;
  toY: number;
  fromScale: number;
  toScale: number;
  blur: number;
  opacityPeak: number;
  /** CSS background (gradient/color) — the nebula color of this band */
  color: string;
  freq?: number;
}

export default function CloudLayer({
  progress, seed, start, end, fromY, toY, fromScale, toScale, blur, opacityPeak, color, freq,
}: Props) {
  const mid = (start + end) / 2;
  const y       = useTransform(progress, [start, end], [`${fromY}%`, `${toY}%`]);
  const scale   = useTransform(progress, [start, end], [fromScale, toScale]);
  const opacity = useTransform(progress, [start, mid, end], [0, opacityPeak, 0]);

  const mask = cloudMask(seed, freq);

  return (
    <motion.div
      aria-hidden
      style={{ y, scale, opacity }}
      className="absolute inset-x-[-30%] top-1/2 h-[70vh] pointer-events-none will-change-transform"
    >
      <div
        className="w-full h-full"
        style={{
          background: color,
          WebkitMaskImage: mask,
          maskImage: mask,
          WebkitMaskSize: "cover",
          maskSize: "cover",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          filter: `blur(${blur}px)`,
        }}
      />
    </motion.div>
  );
}
