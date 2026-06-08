/**
 * ToolsGrid — infinite marquee of tech + spotlight tool cards.
 * The marquee gives constant horizontal motion (fluid feel).
 */
import { motion } from "framer-motion";
import { Terminal, ShieldAlert, Cpu, HardDrive, Code, Globe, Server, Database, Lock, Settings } from "lucide-react";
import SpotlightCard from "../ui/SpotlightCard";
import SectionHeading from "../ui/SectionHeading";
import type { Lang } from "../../hooks/useLang";

const T = {
  es: { kicker: "Capacidades", title: "Arsenal", accent: "técnico" },
  en: { kicker: "Capabilities", title: "Tech", accent: "arsenal" },
};

const MARQUEE = ["TYPESCRIPT", "REACT", "NODE.JS", "PYTHON", "NEXT.JS", "DOCKER", "AWS", "POSTGRESQL", "GO", "RUST", "PENTESTING", "AI / LLMs"];

const TOOLS = [
  { icon: Terminal,    name: "Scripts",    color: "#22D3EE", glow: "rgba(34,211,238,0.14)" },
  { icon: ShieldAlert, name: "Exploits",   color: "#FB7185", glow: "rgba(251,113,133,0.14)" },
  { icon: Cpu,         name: "AI / LLMs",  color: "#A78BFA", glow: "rgba(167,139,250,0.14)" },
  { icon: HardDrive,   name: "Databases",  color: "#FBBF24", glow: "rgba(251,191,36,0.14)" },
  { icon: Code,        name: "TypeScript", color: "#38BDF8", glow: "rgba(56,189,248,0.14)" },
  { icon: Globe,       name: "Next.js",    color: "#E2E8F0", glow: "rgba(226,232,240,0.10)" },
  { icon: Server,      name: "Docker",     color: "#38BDF8", glow: "rgba(56,189,248,0.14)" },
  { icon: Database,    name: "PostgreSQL", color: "#22D3EE", glow: "rgba(34,211,238,0.14)" },
  { icon: Lock,        name: "Pentesting", color: "#34D399", glow: "rgba(52,211,153,0.14)" },
  { icon: Settings,    name: "DevOps",     color: "#FB923C", glow: "rgba(251,146,60,0.14)" },
];

export default function ToolsGrid({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section id="tools" className="relative py-20">
      <div className="px-6 md:px-16 lg:px-24">
        <SectionHeading index="04" kicker={t.kicker} title={t.title} titleAccent={t.accent} />
      </div>

      {/* Infinite marquee */}
      <div className="relative overflow-hidden py-6 mb-12 border-y border-white/[0.06]"
        style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}>
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((word, i) => (
            <span key={i} className="display text-3xl md:text-5xl text-outline mx-6 select-none">
              {word}<span className="text-glow-cyan"> /</span>
            </span>
          ))}
        </div>
      </div>

      {/* Tool grid */}
      <div className="px-6 md:px-16 lg:px-24">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {TOOLS.map(({ icon: Icon, name, color, glow }, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
            >
              <SpotlightCard glowColor={glow} className="glass rounded-2xl p-4 flex items-center gap-3 hover:border-white/20 transition-all cursor-pointer group h-full">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background: `${color}1f` }}>
                  <Icon className="w-4.5 h-4.5" style={{ color }} />
                </div>
                <span className="font-mono text-[11px] text-slate-400 group-hover:text-slate-200 transition-colors">{name}</span>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
