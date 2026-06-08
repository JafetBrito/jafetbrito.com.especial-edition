/**
 * CinematicHero — "REENTRY".
 * A scroll-driven descent: the subject falls through staggered cloud layers
 * while the background transitions from deep space to atmosphere.
 * Bold typography re-focuses attention at key scroll moments.
 *
 * Swap the hero subject by dropping a transparent PNG at /public/subject.png
 * (an astronaut cutout, a figure, your portrait cutout...). Falls back to perfil.png.
 */
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import CloudLayer from "../ui/CloudLayer";
import Starfield from "../ui/Starfield";
import SubjectSequence from "../ui/SubjectSequence";
import type { Lang } from "../../hooks/useLang";

/* ============================================================
   SUBJECT IMAGES — your scroll sequence.
   Drop transparent PNGs in /public and list them here in order.
   They crossfade + scale as you descend (first → last).
   Example dragon sequence:
     const SUBJECTS = ["/dragon-1.png", "/dragon-2.png", "/dragon-3.png"];
   Missing files fall back to /perfil.png automatically.
   ============================================================ */
const SUBJECTS = ["/dragon-1.png?v=5", "/dragon-2.png?v=5", "/dragon-3.png?v=5"];

/* A 4-beat self-presentation revealed during the descent.
   k = kicker/label, a = first line, b = accent line (gradient). */
const T = {
  es: {
    role: "Cyberseguridad & Software",
    scroll: "Desliza para descender",
    phrases: [
      { k: "01 · Experiencia",               a: "Cinco años convirtiendo",  b: "ideas en realidad." },
      { k: "02 · Visión",                    a: "Donde otros ven código,",  b: "yo veo arte." },
      { k: "03 · Ingeniería de la Realidad", a: "El arte de fundir",        b: "ciencia y hacking." },
      { k: "04 · Misión",                    a: "Construyo lo que otros",   b: "creen imposible." },
    ],
  },
  en: {
    role: "Cybersecurity & Software",
    scroll: "Scroll to descend",
    phrases: [
      { k: "01 · Experience",            a: "Five years turning",   b: "ideas into reality." },
      { k: "02 · Vision",                a: "Where others see code,", b: "I see art." },
      { k: "03 · Engineering of Reality", a: "The art of fusing",    b: "science and hacking." },
      { k: "04 · Mission",               a: "I build what others",  b: "believe is impossible." },
    ],
  },
};

export default function CinematicHero({ lang }: { lang: Lang }) {
  const t = T[lang];
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /* ── Background atmospheric transition ── */
  const bg = useTransform(
    scrollYProgress,
    [0, 0.4, 0.72, 1],
    ["#04050c", "#0a0e26", "#241a3a", "#0A0E1A"]
  );

  /* ── Star layer fades as we enter the clouds ── */
  const starsOpacity = useTransform(scrollYProgress, [0, 0.32], [1, 0]);
  const starsScale   = useTransform(scrollYProgress, [0, 0.4], [1, 1.4]);

  /* ── Atmosphere glow grows from the bottom ── */
  const glowOpacity = useTransform(scrollYProgress, [0.15, 0.7], [0, 0.7]);

  /* ── Subject global end-fade (per-image transforms live in SubjectSequence) ── */
  const subjOpacity = useTransform(scrollYProgress, [0, 0.88, 1], [1, 1, 0]);

  /* ── Opening title — hides quickly the moment you scroll ── */
  const titleY       = useTransform(scrollYProgress, [0, 0.08], [0, -200]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.06], [1, 0]);
  const titleBlur    = useTransform(scrollYProgress, [0, 0.06], ["blur(0px)", "blur(12px)"]);

  /* ── Hint fades quickly ── */
  const hintOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

  return (
    <section ref={ref} id="hero" className="relative h-[400vh] md:h-[520vh]">
      {/* Pinned cinematic viewport */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background color */}
        <motion.div className="absolute inset-0" style={{ background: bg }} />

        {/* Stars */}
        <motion.div className="absolute inset-0" style={{ opacity: starsOpacity, scale: starsScale }}>
          <Starfield count={90} />
        </motion.div>

        {/* Bottom atmosphere glow */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-[60vh] pointer-events-none"
          style={{
            opacity: glowOpacity,
            background:
              "radial-gradient(ellipse 80% 100% at 50% 120%, rgba(167,139,250,0.5), rgba(34,211,238,0.18) 40%, transparent 70%)",
          }}
        />

        {/* FAR nebula clouds (behind subject) — deep cosmic violet / indigo */}
        <CloudLayer progress={scrollYProgress} seed={3}  start={0.18} end={0.5}  fromY={60}  toY={-90}  fromScale={0.7} toScale={1.8} blur={16} opacityPeak={0.6}
          color="radial-gradient(ellipse at 40% 40%, #7c3aed 0%, #4c1d95 45%, transparent 75%)" freq={0.014} />
        <CloudLayer progress={scrollYProgress} seed={11} start={0.3}  end={0.62} fromY={70}  toY={-100} fromScale={0.8} toScale={2.1} blur={12} opacityPeak={0.65}
          color="radial-gradient(ellipse at 60% 50%, #db2777 0%, #6d28d9 50%, transparent 78%)" freq={0.012} />

        {/* SUBJECT SEQUENCE (only the active frame is mounted), nudged down a touch */}
        <motion.div className="absolute inset-0 translate-y-[7vh]" style={{ opacity: subjOpacity }}>
          <SubjectSequence progress={scrollYProgress} images={SUBJECTS} />
        </motion.div>

        {/* NEAR nebula clouds (you fly through these) — cyan / magenta star-mist */}
        <CloudLayer progress={scrollYProgress} seed={7}  start={0.4}  end={0.72} fromY={90}  toY={-120} fromScale={1.0} toScale={2.8} blur={8}  opacityPeak={0.8}
          color="radial-gradient(ellipse at 50% 50%, #22d3ee 0%, #6366f1 50%, transparent 80%)" freq={0.01} />
        <CloudLayer progress={scrollYProgress} seed={21} start={0.55} end={0.9}  fromY={100} toY={-140} fromScale={1.2} toScale={3.4} blur={4}  opacityPeak={0.85}
          color="radial-gradient(ellipse at 45% 55%, #e879f9 0%, #7c3aed 55%, transparent 82%)" freq={0.009} />

        {/* Opening title — anchored to the top so it crowns the dragon */}
        <motion.div
          className="absolute inset-x-0 top-0 flex flex-col items-center text-center px-6 pt-[6vh] pointer-events-none"
          style={{ y: titleY, opacity: titleOpacity, filter: titleBlur }}
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="w-2 h-2 rounded-full bg-glow-cyan animate-pulse" />
            <span className="font-mono text-[11px] tracking-[0.35em] uppercase text-slate-300">{t.role}</span>
          </div>
          <h1 className="hero-title display text-[clamp(52px,13vw,150px)] leading-[0.85]">
            <span className="text-gradient block sm:inline">JAFET</span>
            <span className="hidden sm:inline"> </span>
            <span className="text-gradient-violet block sm:inline">BRITO</span>
          </h1>
        </motion.div>

        {/* Mini-presentation — 4 phrases revealed across the descent */}
        {t.phrases.map((p, i) => (
          <ScrollPhrase
            key={i}
            progress={scrollYProgress}
            i={i}
            total={t.phrases.length}
            kicker={p.k}
            a={p.a}
            b={p.b}
          />
        ))}

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-300"
          style={{ opacity: hintOpacity }}
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">{t.scroll}</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>

        {/* Vignette */}
        <div className="absolute inset-0 pointer-events-none"
          style={{ boxShadow: "inset 0 0 200px 40px rgba(0,0,0,0.55)" }} />
      </div>
    </section>
  );
}

/* ── A single presentation phrase, auto-timed to its slot in the descent ── */
function ScrollPhrase({
  progress, i, total, kicker, a, b,
}: {
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  i: number;
  total: number;
  kicker: string;
  a: string;
  b: string;
}) {
  const START = 0.16;
  const END   = 0.94;
  const seg = (END - START) / total;
  const s = START + i * seg;
  const e = s + seg;
  const f = seg * 0.18; // fade in/out portion

  const opacity = useTransform(progress, [s, s + f, e - f, e], [0, 1, 1, 0]);
  const y       = useTransform(progress, [s, e], [70, -70]);

  // Alternate accent color for rhythm
  const accent = i % 2 === 0 ? "text-gradient" : "text-gradient-violet";

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
      style={{ opacity, y }}
    >
      <span className="font-mono text-[10px] sm:text-xs tracking-[0.3em] uppercase text-glow-cyan/80 mb-3 sm:mb-4">
        {kicker}
      </span>
      <h2
        className="display text-[clamp(30px,6vw,80px)] text-white leading-[1.05] max-w-4xl"
        style={{ textShadow: "0 4px 50px rgba(0,0,0,0.78), 0 2px 12px rgba(0,0,0,0.6)" }}
      >
        {a}<br /><span className={accent}>{b}</span>
      </h2>
    </motion.div>
  );
}
