/**
 * Reveal — scroll-triggered entrance. Words/blocks rise + fade with a clip mask.
 * Variants: "up" (default), "mask" (clip reveal), "scale".
 */
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

type Variant = "up" | "mask" | "scale" | "blur";

interface Props {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  className?: string;
}

const VARIANTS = {
  up:    { hidden: { y: 40, opacity: 0 },              show: { y: 0, opacity: 1 } },
  mask:  { hidden: { y: "110%" },                       show: { y: "0%" } },
  scale: { hidden: { scale: 0.9, opacity: 0 },          show: { scale: 1, opacity: 1 } },
  blur:  { hidden: { opacity: 0, filter: "blur(12px)" },show: { opacity: 1, filter: "blur(0px)" } },
};

export default function Reveal({ children, variant = "up", delay = 0, className }: Props) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const v = VARIANTS[variant];

  return (
    <div ref={ref} className={variant === "mask" ? `overflow-hidden ${className ?? ""}` : className}>
      <motion.div
        initial="hidden"
        animate={inView ? "show" : "hidden"}
        variants={v}
        transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}
