/**
 * Carousel — snap slider of project cards with prev/next. (Aceternity style.)
 */
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Slide {
  title: string;
  tag: string;
  img: string;
  color: string;
}

export default function Carousel({ slides }: { slides: Slide[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);

  const go = (dir: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, idx + dir));
    setIdx(next);
    const el = trackRef.current;
    if (el) {
      const card = el.children[next] as HTMLElement;
      el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
    }
  };

  return (
    <div className="relative">
      <div ref={trackRef} className="flex gap-4 overflow-x-auto scroll-smooth pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {slides.map((s) => (
          <a
            key={s.title}
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="snap-start shrink-0 w-[80%] sm:w-[48%] lg:w-[32%] group"
          >
            <div className="rounded-2xl overflow-hidden glass border border-white/8 hover:border-white/20 transition-colors">
              <div className="h-44 relative overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-base-900 via-base-900/20 to-transparent" />
              </div>
              <div className="p-4">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded border" style={{ color: s.color, borderColor: `${s.color}40`, background: `${s.color}10` }}>{s.tag}</span>
                <h4 className="font-heading font-semibold text-slate-100 mt-2">{s.title}</h4>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button onClick={() => go(-1)} disabled={idx === 0}
          className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-300 hover:text-glow-cyan hover:border-glow-cyan/40 transition-colors disabled:opacity-30 cursor-pointer">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button onClick={() => go(1)} disabled={idx === slides.length - 1}
          className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-slate-300 hover:text-glow-cyan hover:border-glow-cyan/40 transition-colors disabled:opacity-30 cursor-pointer">
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
