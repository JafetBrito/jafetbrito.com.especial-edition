/**
 * BlogSection — editorial post cards with spotlight glow.
 */
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import SpotlightCard from "../ui/SpotlightCard";
import SectionHeading from "../ui/SectionHeading";
import type { Lang } from "../../hooks/useLang";

const T = {
  es: { kicker: "Ideas", title: "Blog &", accent: "publicaciones", read: "Leer artículo" },
  en: { kicker: "Ideas", title: "Blog &", accent: "thoughts",      read: "Read article" },
};

const POSTS = [
  {
    date: "Oct 24", tag: "Cybersecurity",
    title: "La Filosofía del Pentesting Moderno",
    excerpt: "Explorando la ingeniería de la realidad y cómo las vulnerabilidades de los sistemas reflejan el comportamiento humano en la web actual.",
    accent: "#22D3EE", glow: "rgba(34,211,238,0.12)",
  },
  {
    date: "Oct 12", tag: "AI & Automation",
    title: "Automatización con Inteligencia Artificial",
    excerpt: "Cómo estructurar flujos de trabajo eficientes utilizando agentes de IA y arquitecturas serverless para optimizar procesos de negocio.",
    accent: "#A78BFA", glow: "rgba(167,139,250,0.12)",
  },
];

export default function BlogSection({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section id="blog" className="relative px-6 md:px-16 lg:px-24 py-20">
      <SectionHeading index="05" kicker={t.kicker} title={t.title} titleAccent={t.accent} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {POSTS.map((post, i) => (
          <motion.div
            key={post.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.65, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard glowColor={post.glow} className="glass rounded-3xl p-7 group hover:border-white/20 transition-all cursor-pointer h-full">
              <a href="#" target="_blank" rel="noopener noreferrer" className="block h-full relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] px-3 py-1 rounded-full border"
                    style={{ color: post.accent, borderColor: `${post.accent}30`, background: `${post.accent}12` }}>
                    {post.tag}
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">{post.date}</span>
                </div>
                <h3 className="font-heading font-semibold text-2xl text-slate-100 leading-tight mb-3 group-hover:opacity-90 transition-opacity">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">{post.excerpt}</p>
                <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold group-hover:gap-3 transition-all"
                  style={{ color: post.accent }}>
                  {t.read} <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </a>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
