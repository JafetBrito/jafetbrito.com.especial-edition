/**
 * Terminal — animated live-coding terminal. (Aceternity "terminal" style.)
 */
import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

function Terminal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("h-full rounded-3xl overflow-hidden border border-glow-cyan/20 bg-[#04060c]/95 flex flex-col", className)}>
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/8">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-slate-500 text-xs font-mono">jafet@reality: ~</span>
      </div>
      <div className="p-4 font-mono text-[13px] leading-relaxed space-y-1 flex-1">
        {children}
      </div>
    </div>
  );
}

/* Continuously scrolling lines of code (the "live coding" terminal). */
const CODE: { t: string; c?: string }[] = [
  { t: "import { reality } from './engine'", c: "text-glow-violet" },
  { t: "const target = await scan(network)", c: "text-slate-300" },
  { t: "if (target.vulnerable) {", c: "text-glow-cyan" },
  { t: "  exploit.deploy({ stealth: true })", c: "text-slate-300" },
  { t: "  console.log('access granted')", c: "text-glow-mint" },
  { t: "}", c: "text-glow-cyan" },
  { t: "reality.render(<Future />)", c: "text-glow-violet" },
  { t: "// shipping at 03:00 again", c: "text-slate-600" },
  { t: "git commit -m 'it works ✦'", c: "text-slate-300" },
  { t: "deploy --prod --confident", c: "text-glow-mint" },
];

export function CodeTerminal() {
  const lines = [...CODE, ...CODE];
  return (
    <Terminal className="text-[12px]">
      <div className="relative h-full overflow-hidden">
        <motion.div
          animate={{ y: ["0%", "-50%"] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="space-y-1.5"
        >
          {lines.map((l, i) => (
            <p key={i} className={l.c ?? "text-slate-400"}>
              <span className="text-slate-600 select-none mr-2">{String((i % CODE.length) + 1).padStart(2, "0")}</span>
              {l.t}
            </p>
          ))}
        </motion.div>
        <span className="absolute bottom-0 left-0 text-glow-cyan animate-pulse">▍</span>
      </div>
    </Terminal>
  );
}
