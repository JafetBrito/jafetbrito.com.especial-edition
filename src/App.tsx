import { useState, useCallback } from "react";

import { detectLang }      from "./hooks/useLang";
import SmoothScroll        from "./components/ui/SmoothScroll";
import CustomCursor        from "./components/ui/CustomCursor";
import Loader              from "./components/ui/Loader";
import AuroraBackground    from "./components/ui/AuroraBackground";
import Vortex              from "./components/ui/Vortex";
import FloatingNav         from "./components/ui/FloatingNav";
import CinematicHero       from "./components/sections/CinematicHero";
import AboutBento          from "./components/sections/AboutBento";
import LinkPortal          from "./components/sections/LinkPortal";
import FlipBoardSection    from "./components/sections/FlipBoardSection";
import ProjectsGrid        from "./components/sections/ProjectsGrid";
import ToolsGrid           from "./components/sections/ToolsGrid";
import BlogSection         from "./components/sections/BlogSection";
import FooterCTA           from "./components/sections/FooterCTA";

/* Language auto-detected from browser preferences — no toggle */
const lang = detectLang();

const NAV = {
  es: {
    items: [
      { label: "Inicio",    href: "#hero"     },
      { label: "Sobre mí",  href: "#about"    },
      { label: "Proyectos", href: "#projects" },
      { label: "Arsenal",   href: "#tools"    },
      { label: "Blog",      href: "#blog"     },
    ],
    cta: "Contacto",
  },
  en: {
    items: [
      { label: "Home",     href: "#hero"     },
      { label: "About",    href: "#about"    },
      { label: "Projects", href: "#projects" },
      { label: "Arsenal",  href: "#tools"    },
      { label: "Blog",     href: "#blog"     },
    ],
    cta: "Contact",
  },
};

export default function App() {
  const [ready, setReady] = useState(false);
  const onLoaderDone = useCallback(() => setReady(true), []);
  const nav = NAV[lang];

  return (
    <SmoothScroll>
      {/* Global overlays */}
      <Loader onDone={onLoaderDone} />
      <CustomCursor />
      <AuroraBackground />
      <Vortex />
      <div className="noise fixed inset-0 z-0" />

      {/* Floating nav appears on scroll */}
      {ready && <FloatingNav items={nav.items} ctaLabel={nav.cta} />}

      {/* Page */}
      <main className={`relative z-10 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
        style={{ maxWidth: 1500, margin: "0 auto" }}>
        <CinematicHero lang={lang} />
        <AboutBento   lang={lang} />
        <LinkPortal   lang={lang} />
        <FlipBoardSection lang={lang} />
        <ProjectsGrid lang={lang} />
        <ToolsGrid    lang={lang} />
        <BlogSection  lang={lang} />
        <FooterCTA    lang={lang} />
      </main>
    </SmoothScroll>
  );
}
