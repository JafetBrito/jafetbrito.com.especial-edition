/**
 * FlipBoard — split-flap departure-board that cycles through words.
 * (Aceternity "text-flipping-board" style.) Each cell flips to its char.
 */
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "../../lib/utils";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function FlipBoard({ words, interval = 2600, className }: {
  words: string[]; interval?: number; className?: string;
}) {
  const [wi, setWi] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setWi((i) => (i + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [words.length, interval]);

  const maxLen = Math.max(...words.map((w) => w.length));
  const target = words[wi].toUpperCase().padEnd(maxLen, " ");

  return (
    <div className={cn("flex flex-wrap justify-center gap-1.5 sm:gap-2", className)}>
      {Array.from({ length: maxLen }).map((_, i) => (
        <FlapCell key={i} char={target[i]} delay={i * 55} />
      ))}
    </div>
  );
}

function FlapCell({ char, delay }: { char: string; delay: number }) {
  const [disp, setDisp] = useState(char);

  useEffect(() => {
    let spins = 0;
    let timer: ReturnType<typeof setTimeout>;
    const startTimer = setTimeout(function spin() {
      spins++;
      if (spins < 6 && char !== " ") {
        setDisp(CHARS[Math.floor(Math.random() * CHARS.length)]);
        timer = setTimeout(spin, 45);
      } else {
        setDisp(char);
      }
    }, delay);
    return () => { clearTimeout(startTimer); clearTimeout(timer); };
  }, [char, delay]);

  return (
    <span className="relative w-8 h-11 sm:w-12 sm:h-16 rounded-md bg-gradient-to-b from-[#11182b] to-[#070a14] border border-white/10 shadow-inner flex items-center justify-center overflow-hidden [perspective:300px]">
      <span className="absolute inset-x-0 top-1/2 -translate-y-px h-px bg-black/70 z-10" />
      <AnimatePresence mode="popLayout">
        <motion.span
          key={disp}
          initial={{ rotateX: -90, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 90, opacity: 0 }}
          transition={{ duration: 0.13, ease: "easeOut" }}
          className="font-mono text-lg sm:text-3xl font-bold text-glow-cyan"
        >
          {disp === " " ? " " : disp}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
