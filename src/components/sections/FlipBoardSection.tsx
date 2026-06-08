/**
 * FlipBoardSection — a statement interlude with a split-flap board cycling
 * through the worlds Jafet moves between.
 */
import { motion } from "framer-motion";
import FlipBoard from "../ui/FlipBoard";
import type { Lang } from "../../hooks/useLang";

const T = {
  es: {
    pre: "Una mente,",
    post: "muchos mundos.",
    words: ["SOFTWARE", "SECURITY", "HACKING", "DISENO", "CIENCIA", "REALIDAD"],
    sub: "Me muevo entre disciplinas que la mayoría mantiene separadas.",
  },
  en: {
    pre: "One mind,",
    post: "many worlds.",
    words: ["SOFTWARE", "SECURITY", "HACKING", "DESIGN", "SCIENCE", "REALITY"],
    sub: "I move between disciplines most people keep apart.",
  },
};

export default function FlipBoardSection({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section className="relative px-6 md:px-16 lg:px-24 py-28 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="aurora-blob" style={{ top: "20%", left: "50%", transform: "translateX(-50%)", width: 560, height: 360, background: "rgba(34,211,238,0.1)" }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col items-center text-center"
      >
        <h2 className="display text-[clamp(32px,7vw,90px)] text-slate-100 mb-3">
          {t.pre} <span className="text-gradient">{t.post}</span>
        </h2>

        <div className="my-8">
          <FlipBoard words={t.words} />
        </div>

        <p className="font-mono text-sm text-slate-400 max-w-md">{t.sub}</p>
      </motion.div>
    </section>
  );
}
