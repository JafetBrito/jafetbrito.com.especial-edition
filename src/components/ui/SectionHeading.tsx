/**
 * SectionHeading — consistent section title with index number + big display heading.
 */
import Reveal from "./Reveal";

interface Props {
  index: string;
  kicker: string;
  title: string;
  titleAccent?: string;
}

export default function SectionHeading({ index, kicker, title, titleAccent }: Props) {
  return (
    <div className="mb-12">
      <Reveal variant="up">
        <div className="flex items-center gap-3 mb-4">
          <span className="font-mono text-xs text-glow-cyan">{index}</span>
          <span className="h-px w-10 bg-glow-cyan/40" />
          <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-slate-500">
            {kicker.toUpperCase()}
          </span>
        </div>
      </Reveal>
      <Reveal variant="mask" delay={0.05}>
        <h2 className="display text-[clamp(34px,6vw,72px)] text-slate-100">
          {title}{" "}
          {titleAccent && <span className="text-gradient">{titleAccent}</span>}
        </h2>
      </Reveal>
    </div>
  );
}
