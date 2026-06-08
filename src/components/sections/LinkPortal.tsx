/**
 * LinkPortal — "Portal de enlaces" as glowing wormhole tiles over the nebula.
 * Each link is an orb with a rotating energy ring (portal) in the brand color.
 * Edit the `href`s with your real links.
 */
import { motion } from "framer-motion";
import { ArrowUpRight, Briefcase, FileDown, type LucideIcon } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import SectionHeading from "../ui/SectionHeading";
import { CardContainer, CardItem } from "../ui/Card3D";
import type { Lang } from "../../hooks/useLang";

/* Official brand SVG paths (24x24) */
const PATHS = {
  github: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  linkedin: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
  x: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
};

interface LinkItem {
  name: string;
  color: string;
  glow: string;
  href: string;
  path?: string;       // brand svg path
  Icon?: LucideIcon;   // or a lucide icon
  featured?: boolean;
}

const LINKS: LinkItem[] = [
  { name: "GitHub",         color: "#f0f0f0", glow: "rgba(240,240,240,0.12)", href: "#", path: PATHS.github,  featured: true },
  { name: "YouTube",        color: "#FF3B30", glow: "rgba(255,59,48,0.16)",   href: "#", path: PATHS.youtube, featured: true },
  { name: "LinkedIn",       color: "#3aa8e0", glow: "rgba(58,168,224,0.18)",  href: "#", path: PATHS.linkedin },
  { name: "X",              color: "#f0f0f0", glow: "rgba(240,240,240,0.1)",  href: "#", path: PATHS.x },
  { name: "Rubics Digital", color: "#22D3EE", glow: "rgba(34,211,238,0.18)",  href: "#", Icon: Briefcase },
  { name: "Currículum",     color: "#A78BFA", glow: "rgba(167,139,250,0.18)", href: "#", Icon: FileDown },
];

const T = {
  es: {
    kicker: "Conecta", title: "Portal de", accent: "enlaces",
    desc: {
      GitHub: "Código & repositorios",
      YouTube: "Ingeniería de la Realidad",
      LinkedIn: "Perfil profesional",
      X: "Pensamientos en tiempo real",
      "Rubics Digital": "Mi estudio · SaaS",
      "Currículum": "Descargar PDF",
    } as Record<string, string>,
    visit: "Visitar",
  },
  en: {
    kicker: "Connect", title: "Link", accent: "portal",
    desc: {
      GitHub: "Code & repositories",
      YouTube: "Engineering of Reality",
      LinkedIn: "Professional profile",
      X: "Real-time thoughts",
      "Rubics Digital": "My studio · SaaS",
      "Currículum": "Download CV (PDF)",
    } as Record<string, string>,
    visit: "Visit",
  },
};

function Orb({ color, path, Icon, big }: { color: string; path?: string; Icon?: LucideIcon; big?: boolean }) {
  const size = big ? "w-16 h-16" : "w-14 h-14";
  return (
    <div className={`relative ${size} shrink-0`}>
      {/* rotating energy ring */}
      <div
        className="absolute inset-0 rounded-full animate-spin-slow opacity-70 group-hover:opacity-100 transition-opacity"
        style={{ background: `conic-gradient(from 0deg, transparent 0%, ${color} 30%, transparent 65%)` }}
      />
      {/* inner core */}
      <div className="absolute inset-[2px] rounded-full bg-[#070a14] flex items-center justify-center group-hover:scale-105 transition-transform" style={{ color }}>
        {path ? (
          <svg viewBox="0 0 24 24" fill="currentColor" className={big ? "w-7 h-7" : "w-6 h-6"}><path d={path} /></svg>
        ) : Icon ? (
          <Icon className={big ? "w-7 h-7" : "w-6 h-6"} />
        ) : null}
      </div>
    </div>
  );
}

export default function LinkPortal({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section id="portal" className="relative px-6 md:px-16 lg:px-24 py-24 overflow-hidden">
      {/* Space continuity */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div className="aurora-blob" style={{ top: "10%", right: "-5%", width: 440, height: 440, background: "rgba(34,211,238,0.12)" }} />
        <div className="aurora-blob" style={{ bottom: "0%", left: "-5%", width: 460, height: 380, background: "rgba(167,139,250,0.14)" }} />
      </div>

      <div className="relative z-10">
        <SectionHeading index="02" kicker={t.kicker} title={t.title} titleAccent={t.accent} />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {LINKS.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className={link.featured ? "col-span-2" : "col-span-1"}
            >
              <CardContainer className="h-full" containerClassName="h-full">
                <SpotlightCard
                  glowColor={link.glow}
                  className="glass rounded-3xl h-full p-6 border border-white/8 hover:border-white/20 transition-colors group cursor-pointer [transform-style:preserve-3d]"
                >
                  {link.featured ? (
                    <div className="flex items-center gap-5 h-full">
                      <CardItem translateZ={55}><Orb color={link.color} path={link.path} Icon={link.Icon} big /></CardItem>
                      <CardItem translateZ={30} className="flex-1 min-w-0">
                        <h3 className="font-heading font-bold text-xl text-slate-50">{link.name}</h3>
                        <p className="text-sm text-slate-400 mt-0.5">{t.desc[link.name]}</p>
                      </CardItem>
                      <span className="flex items-center gap-1 text-xs font-mono text-slate-500 group-hover:text-slate-200 transition-colors">
                        {t.visit} <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-start gap-4 h-full">
                      <CardItem translateZ={55}><Orb color={link.color} path={link.path} Icon={link.Icon} /></CardItem>
                      <CardItem translateZ={25} className="flex-1">
                        <h3 className="font-heading font-bold text-base text-slate-50">{link.name}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{t.desc[link.name]}</p>
                      </CardItem>
                      <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-slate-200 group-hover:translate-x-0.5 transition-all" />
                    </div>
                  )}
                </SpotlightCard>
              </CardContainer>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
