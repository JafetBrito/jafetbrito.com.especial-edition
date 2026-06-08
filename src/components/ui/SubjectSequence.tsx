/**
 * SubjectSequence — flipbook of subject images driven by scroll.
 *
 * Only the ACTIVE frame is mounted in the DOM at any time, so it is impossible
 * to ever see a previous image lingering in the background. New frames fade in
 * quickly; the old one is removed instantly (no overlap). Scales as you scroll
 * for a sense of flight. Scales cleanly to 6–7+ images.
 */
import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "framer-motion";

interface Props {
  progress: MotionValue<number>;
  images: string[];
  fallback?: string;
}

export default function SubjectSequence({ progress, images, fallback = "/perfil.png" }: Props) {
  const total = images.length;
  const [idx, setIdx] = useState(0);

  // Preload every frame in the background so swaps are instant on mobile.
  useEffect(() => {
    images.forEach((src) => { const i = new Image(); i.src = src; });
  }, [images]);

  // Pick the active frame from scroll progress.
  useMotionValueEvent(progress, "change", (v) => {
    const i = Math.min(total - 1, Math.max(0, Math.floor(v * total)));
    setIdx((prev) => (prev === i ? prev : i));
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <Frame
        key={idx}
        src={images[idx]}
        progress={progress}
        index={idx}
        total={total}
        fallback={fallback}
      />
    </div>
  );
}

function Frame({
  src, progress, index, total, fallback,
}: {
  src: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
  fallback: string;
}) {
  const seg = 1 / total;
  const segStart = index * seg;
  const segEnd = (index + 1) * seg;

  // Subtle flight motion while this frame is on screen
  const scale = useTransform(progress, [segStart, segEnd], [1.04, 1.16]);
  const y     = useTransform(progress, [segStart, segEnd], ["3%", "-5%"]);

  return (
    <motion.img
      src={src}
      onError={(e) => {
        const img = e.currentTarget;
        if (img.src.indexOf(fallback) === -1) img.src = fallback;
      }}
      alt="Jafet Brito"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      style={{
        scale, y,
        filter: "drop-shadow(0 0 60px rgba(52,211,153,0.3)) drop-shadow(0 0 30px rgba(167,139,250,0.28))",
      }}
      className="absolute max-w-[94vw] max-h-[54vh] sm:max-h-[60vh] object-contain will-change-transform"
    />
  );
}
