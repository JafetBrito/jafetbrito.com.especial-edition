/**
 * ContainerScroll — a screen that rotates from tilted to flat as you scroll,
 * revealing a website. (Aceternity "container-scroll-animation" style.)
 * Natural flow layout (no fixed vh) so it never overlaps the section heading.
 */
import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ContainerScroll({ titleComponent, children }: {
  titleComponent: ReactNode;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const rotate    = useTransform(scrollYProgress, [0, 0.5], [18, 0]);
  const scale     = useTransform(scrollYProgress, [0, 0.5], [1.03, 1]);
  const translate = useTransform(scrollYProgress, [0, 0.5], [30, -10]);

  return (
    <div ref={ref} className="relative py-6">
      <div style={{ perspective: "1100px" }}>
        <motion.div style={{ y: translate }} className="max-w-2xl mx-auto text-center mb-6">
          {titleComponent}
        </motion.div>

        <motion.div
          style={{ rotateX: rotate, scale, boxShadow: "0 24px 70px rgba(0,0,0,0.55), 0 0 50px rgba(34,211,238,0.1)" }}
          className="max-w-3xl mx-auto h-[13rem] sm:h-[18rem] md:h-[22rem] w-full rounded-[20px] border border-white/15 bg-[#0a0e1a] p-1.5"
        >
          <div className="h-full w-full overflow-hidden rounded-2xl bg-base-900">
            {children}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
