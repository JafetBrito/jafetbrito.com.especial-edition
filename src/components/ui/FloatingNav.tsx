/**
 * FloatingNav — Glassmorphism floating navigation bar.
 * Appears after scrolling past the hero. Fixed top with spacing.
 */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

interface NavItem { label: string; href: string }

interface Props {
  items: NavItem[];
  ctaLabel: string;
}

export default function FloatingNav({ items, ctaLabel }: Props) {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // Hide while scrolling down, reveal while scrolling up (after the hero)
      if (y < 120) setVisible(false);
      else if (y > lastY + 4) setVisible(false);  // scrolling down
      else if (y < lastY - 4) setVisible(true);   // scrolling up
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
    setActive(href);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed top-4 left-4 right-4 z-[500] flex justify-center pointer-events-none"
        >
          <div className="pointer-events-auto flex items-center gap-1 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full bg-black/60 backdrop-blur-xl border border-white/8 shadow-[0_0_40px_rgba(0,0,0,0.8)] max-w-[92vw]">
            {/* Logo dot */}
            <span className="w-2 h-2 rounded-full bg-glow-cyan ml-1 mr-2 sm:mr-3 animate-pulse shrink-0" />

            {/* Section links — hidden on small screens */}
            <div className="hidden md:flex items-center gap-1">
              {items.map(({ label, href }) => (
                <button
                  key={href}
                  onClick={() => scrollTo(href)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-xs font-mono transition-all duration-200 cursor-pointer whitespace-nowrap",
                    active === href
                      ? "bg-glow-cyan/10 text-glow-cyan"
                      : "text-white/50 hover:text-white"
                  )}
                >
                  {label}
                </button>
              ))}
              <div className="w-px h-4 bg-white/10 mx-1" />
            </div>

            <button
              onClick={() => scrollTo("#contact")}
              className="px-4 py-1.5 rounded-full text-xs font-mono font-bold bg-glow-cyan/10 text-glow-cyan border border-glow-cyan/30 hover:bg-glow-cyan/20 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              {ctaLabel}
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
