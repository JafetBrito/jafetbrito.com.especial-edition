/**
 * ProjectsGrid — "Proyectos" with a Container-Scroll website showcase
 * + a carousel of more work. (Belco removed.)
 * Swap SHOWCASE_IMG with a real screenshot of your site.
 */
import SectionHeading from "../ui/SectionHeading";
import ContainerScroll from "../ui/ContainerScroll";
import Carousel, { type Slide } from "../ui/Carousel";
import type { Lang } from "../../hooks/useLang";

const SHOWCASE_IMG = "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=68";

const SLIDES: Slide[] = [
  { title: "Mishi Maps 3D",      tag: "Next.js · WebGL", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=68", color: "#a78bfa" },
  { title: "WhatsApp AI SaaS",   tag: "Python · OpenAI", img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=68", color: "#34d399" },
  { title: "Security Dashboard", tag: "React · Node",     img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=68", color: "#22d3ee" },
  { title: "E-commerce Platform",tag: "Next.js · Stripe", img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=600&q=68", color: "#fb7185" },
];

const T = {
  es: {
    kicker: "Trabajo", title: "Proyectos", accent: "destacados",
    showcaseTag: "// proyecto destacado",
    showcaseTitle: "Rubics Digital Solutions",
    showcaseSub: "Plataforma SaaS de automatización para negocios.",
    more: "Más trabajos",
  },
  en: {
    kicker: "Work", title: "Featured", accent: "projects",
    showcaseTag: "// featured project",
    showcaseTitle: "Rubics Digital Solutions",
    showcaseSub: "Business automation SaaS platform.",
    more: "More work",
  },
};

export default function ProjectsGrid({ lang }: { lang: Lang }) {
  const t = T[lang];

  return (
    <section id="projects" className="relative px-6 md:px-16 lg:px-24 pt-16 overflow-hidden">
      <SectionHeading index="03" kicker={t.kicker} title={t.title} titleAccent={t.accent} />

      {/* Website showcase that rotates flat as you scroll */}
      <ContainerScroll
        titleComponent={
          <>
            <p className="font-mono text-glow-cyan text-xs mb-1.5">{t.showcaseTag}</p>
            <h3 className="font-heading font-bold text-2xl sm:text-3xl text-slate-100">{t.showcaseTitle}</h3>
            <p className="text-slate-400 text-xs sm:text-sm mt-1.5">{t.showcaseSub}</p>
          </>
        }
      >
        <img src={SHOWCASE_IMG} alt={t.showcaseTitle} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
      </ContainerScroll>

      {/* Carousel of more work */}
      <div className="mt-8">
        <h3 className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500 mb-5">{t.more}</h3>
        <Carousel slides={SLIDES} />
      </div>
    </section>
  );
}
