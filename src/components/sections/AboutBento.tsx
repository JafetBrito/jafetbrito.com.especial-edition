/**
 * AboutBento — "Quién soy" as a profile hub of FLIP CARDS over a space nebula.
 * Click the ↻ on any card to flip it in 3D and reveal a themed back:
 *   · Profile  → simulated hacker terminal
 *   · Bio      → photo
 *   · 5 años   → "Desde 2020 · +10.000 horas"
 *   · 50+      → focus areas
 *   · 100%     → 🎩 White Hat
 *
 * Edit your real contacts where marked CONTACT.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Send, ArrowUpRight, RotateCw } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import SectionHeading from "../ui/SectionHeading";
import { CodeTerminal } from "../ui/Terminal";
import { cn } from "../../lib/utils";
import type { Lang } from "../../hooks/useLang";

/* CONTACT — edit these two */
const EMAIL = "hello@rubicsdigitalsolutions.ca";
const TELEGRAM_USER = "TuUsuario";

const T = {
  es: {
    kicker: "Quién soy", title: "Más que", accent: "código.",
    handle: "@jafetbrito",
    role: "Ingeniero de Software & Ciberseguridad",
    status: "Disponible para proyectos",
    online: "ONLINE",
    contact: "Contacto directo",
    emailLabel: "Email",
    tgLabel: "Telegram",
    bioKicker: "// sobre mí",
    bio: "Ingeniero de software y especialista en ciberseguridad. Durante 5 años he construido sistemas, roto otros —siempre de forma ética— y convertido ideas imposibles en productos que funcionan.",
    taglinePre: "Mezclo la precisión de la ingeniería con la libertad del arte. A eso le llamo",
    reality: "Ingeniería de la Realidad",
    bioBack: "Construyendo el futuro, una línea a la vez.",
    stats: [
      { n: "5",    l: "Años de experiencia", back: "Desde 2020", sub: "+10.000 horas" },
      { n: "50+",  l: "Proyectos entregados", back: "Full-stack", sub: "Web · SaaS · IA · Sec" },
    ],
  },
  en: {
    kicker: "Who I am", title: "More than", accent: "code.",
    handle: "@jafetbrito",
    role: "Software Engineer & Cybersecurity",
    status: "Available for projects",
    online: "ONLINE",
    contact: "Direct contact",
    emailLabel: "Email",
    tgLabel: "Telegram",
    bioKicker: "// about me",
    bio: "Software engineer and cybersecurity specialist. For 5 years I've built systems, broken others —always ethically— and turned impossible ideas into products that actually work.",
    taglinePre: "I blend the precision of engineering with the freedom of art. I call it",
    reality: "Engineering of Reality",
    bioBack: "Building the future, one line at a time.",
    stats: [
      { n: "5",    l: "Years of experience", back: "Since 2020", sub: "+10,000 hours" },
      { n: "50+",  l: "Projects shipped", back: "Full-stack", sub: "Web · SaaS · AI · Sec" },
    ],
  },
};

/* ── Entrance wrapper (cascade in from the parallax above) ── */
function Appear({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── 3D Flip card. Click ↻ to flip; click the back to flip it home. ── */
function FlipCard({ front, back, className }: { front: React.ReactNode; back: React.ReactNode; className?: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div className={cn("[perspective:1600px]", className)}>
      <div
        className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d]"
        style={{ transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)", transitionTimingFunction: "cubic-bezier(0.16,1,0.3,1)" }}
      >
        {/* FRONT */}
        <div className="absolute inset-0 [backface-visibility:hidden]">
          {front}
          <button
            onClick={(e) => { e.stopPropagation(); setFlipped(true); }}
            title="Girar"
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/45 backdrop-blur border border-white/15 flex items-center justify-center text-slate-300 hover:text-glow-cyan hover:border-glow-cyan/50 transition-colors cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>
        {/* BACK */}
        <div
          className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] cursor-pointer"
          onClick={() => setFlipped(false)}
        >
          {back}
        </div>
      </div>
    </div>
  );
}

/* ── Live-coding terminal shown behind the profile card ── */
function TerminalBack() {
  return <CodeTerminal />;
}

export default function AboutBento({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section id="about" className="relative px-6 md:px-16 lg:px-24 py-24 overflow-hidden">
      {/* Space nebula continuity */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="aurora-blob" style={{ top: "5%", left: "-5%", width: 420, height: 420, background: "rgba(124,58,237,0.16)" }} />
        <div className="aurora-blob" style={{ bottom: "0%", right: "-5%", width: 480, height: 380, background: "rgba(34,211,238,0.12)" }} />
      </div>

      <div className="relative z-10">
        <SectionHeading index="01" kicker={t.kicker} title={t.title} titleAccent={t.accent} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* ── PROFILE (flips → terminal) ── */}
          <Appear className="lg:col-span-1">
            <FlipCard
              className="h-[470px]"
              back={<TerminalBack />}
              front={
                <SpotlightCard glowColor="rgba(34,211,238,0.1)" className="glass rounded-3xl overflow-hidden h-full">
                  <div className="relative h-32 overflow-hidden group">
                    <img src="/portada.png" alt="" className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1020] via-[#0b1020]/30 to-transparent" />
                    <span className="absolute top-3 left-3 w-5 h-5 border-t-2 border-l-2 border-glow-cyan/70" />
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-glow-mint/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-glow-mint animate-pulse" />
                      <span className="font-mono text-[9px] tracking-widest text-glow-mint">{t.online}</span>
                    </div>
                  </div>

                  <div className="px-6 pb-6 -mt-12 relative">
                    <div className="gradient-ring w-24 h-24">
                      <div className="w-full h-full rounded-[22px] overflow-hidden bg-base-900">
                        <img src="/perfil.png" alt="Jafet Brito" className="w-full h-full object-cover" />
                      </div>
                    </div>
                    <h3 className="mt-4 font-heading font-bold text-2xl text-slate-50">Jafet Brito</h3>
                    <p className="font-mono text-xs text-glow-cyan">{t.handle}</p>
                    <p className="text-sm text-slate-400 mt-1">{t.role}</p>

                    <div className="flex items-center gap-2 mt-3">
                      <span className="relative flex">
                        <span className="w-2 h-2 rounded-full bg-glow-mint" />
                        <span className="absolute inset-0 w-2 h-2 rounded-full bg-glow-mint animate-ping opacity-50" />
                      </span>
                      <span className="font-mono text-xs text-glow-mint">{t.status}</span>
                    </div>

                    <div className="mt-5">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500">{t.contact}</span>
                      <div className="mt-3 space-y-2">
                        <a href={`mailto:${EMAIL}`}
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-glow-cyan/40 hover:bg-white/[0.05] transition-all group cursor-pointer">
                          <span className="w-8 h-8 rounded-lg bg-glow-cyan/15 flex items-center justify-center text-glow-cyan shrink-0"><Mail className="w-4 h-4" /></span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-medium text-slate-100">{t.emailLabel}</span>
                            <span className="block text-xs font-mono text-slate-500 truncate">{EMAIL}</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-glow-cyan transition-all" />
                        </a>
                        <a href={`https://t.me/${TELEGRAM_USER}`} target="_blank" rel="noopener noreferrer"
                          className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#3aa8e0]/50 hover:bg-white/[0.05] transition-all group cursor-pointer">
                          <span className="w-8 h-8 rounded-lg bg-[#229ED9]/20 flex items-center justify-center text-[#3aa8e0] shrink-0"><Send className="w-4 h-4" /></span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-medium text-slate-100">{t.tgLabel}</span>
                            <span className="block text-xs font-mono text-slate-500 truncate">{t.handle}</span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-[#3aa8e0] transition-all" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              }
            />
          </Appear>

          {/* ── BIO (flips → photo) ── */}
          <Appear className="lg:col-span-2" delay={0.1}>
            <FlipCard
              className="h-[470px]"
              back={
                <div className="h-full rounded-3xl overflow-hidden relative">
                  <img src="/portada.png" alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                  <p className="absolute bottom-7 left-8 right-8 font-heading text-2xl text-white leading-tight">{t.bioBack}</p>
                </div>
              }
              front={
                <SpotlightCard glowColor="rgba(167,139,250,0.08)" className="glass rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-center">
                  <span className="font-mono text-[11px] tracking-widest text-glow-violet/80 mb-4">{t.bioKicker}</span>
                  <p className="text-xl sm:text-2xl text-slate-200 leading-relaxed">{t.bio}</p>
                  <p className="text-base sm:text-lg text-slate-400 leading-relaxed mt-4">
                    {t.taglinePre}{" "}<span className="text-gradient font-semibold">{t.reality}</span>.
                  </p>
                </SpotlightCard>
              }
            />
          </Appear>

          {/* ── STATS (each flips) ── */}
          <Appear className="lg:col-span-3" delay={0.2}>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {t.stats.map((s, i) => {
                const accent = ["text-glow-cyan", "text-glow-violet"][i];
                const glow = ["rgba(34,211,238,0.12)", "rgba(167,139,250,0.12)"][i];
                return (
                  <FlipCard
                    key={s.l}
                    className="h-36 sm:h-44"
                    back={
                      <div className="h-full glass rounded-2xl flex flex-col items-center justify-center text-center px-3">
                        <div className={`font-heading font-bold text-base sm:text-xl ${accent}`}>{s.back}</div>
                        {s.sub && <div className="text-[10px] sm:text-xs font-mono text-slate-400 mt-1">{s.sub}</div>}
                      </div>
                    }
                    front={
                      <SpotlightCard glowColor={glow} className="glass rounded-2xl h-full flex flex-col items-center justify-center text-center px-3">
                        <div className={`display text-4xl sm:text-6xl ${accent}`}>{s.n}</div>
                        <div className="text-[9px] sm:text-[10px] font-mono text-slate-500 uppercase tracking-widest mt-1.5 leading-tight">{s.l}</div>
                      </SpotlightCard>
                    }
                  />
                );
              })}
            </div>
          </Appear>

        </div>
      </div>
    </section>
  );
}
