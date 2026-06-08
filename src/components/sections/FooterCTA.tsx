/**
 * FooterCTA — big closing call to action with shimmer headline + moving-border button.
 */
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import MovingBorder from "../ui/MovingBorder";
import MagneticButton from "../ui/MagneticButton";
import Reveal from "../ui/Reveal";
import type { Lang } from "../../hooks/useLang";

const T = {
  es: { line1: "Construyamos", line2: "algo épico", sub: "¿Tienes una idea? Hagámosla realidad.", cta: "Iniciar proyecto", copy: "Ingeniería de la Realidad" },
  en: { line1: "Let's build", line2: "something epic", sub: "Got an idea? Let's make it real.", cta: "Start a project", copy: "Engineering of Reality" },
};

export default function FooterCTA({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <footer id="contact" className="relative px-6 md:px-16 lg:px-24 pt-28 pb-12 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 100%, rgba(34,211,238,0.08), transparent)" }} />

      <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-14 md:mb-24" />

      <div className="text-center mb-14 relative z-10">
        <h2 className="display text-[clamp(34px,9vw,140px)] mb-7 break-words">
          <Reveal variant="mask"><span className="text-slate-100 block">{t.line1}</span></Reveal>
          <Reveal variant="mask" delay={0.08}><span className="text-shimmer block">{t.line2}</span></Reveal>
        </h2>

        <Reveal variant="up" delay={0.15}>
          <p className="font-mono text-slate-400 text-sm mb-11">{t.sub}</p>
        </Reveal>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-block"
        >
          <MagneticButton strength={0.5} className="inline-flex">
            <MovingBorder containerClassName="inline-flex">
              <a href="mailto:hello@rubicsdigitalsolutions.ca"
                className="flex items-center gap-2.5 px-9 py-4 font-mono font-bold text-sm text-slate-100 hover:text-glow-cyan transition-colors cursor-pointer">
                <Mail className="w-4 h-4" /> {t.cta} <ArrowUpRight className="w-4 h-4" />
              </a>
            </MovingBorder>
          </MagneticButton>
        </motion.div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-500 font-mono text-[11px] relative z-10">
        <span>© 2026 Jafet Brito</span>
        <span className="text-glow-cyan/40">{t.copy}</span>
        <span>jafetbrito.com</span>
      </div>
    </footer>
  );
}
