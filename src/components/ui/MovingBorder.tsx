/**
 * MovingBorder — Rotating conic-gradient animated border.
 * Wraps any element with a spinning neon border.
 */
import { type ReactNode } from "react";
import { cn } from "../../lib/utils";

interface Props {
  children: ReactNode;
  className?: string;
  borderClassName?: string;
  containerClassName?: string;
}

export default function MovingBorder({
  children,
  className,
  borderClassName,
  containerClassName,
}: Props) {
  return (
    <div className={cn("relative inline-flex", containerClassName)}>
      {/* Rotating gradient border */}
      <div className="absolute inset-0 rounded-xl overflow-hidden">
        <div
          className={cn(
            "absolute -inset-2 animate-spin-slow opacity-70",
            borderClassName
          )}
          style={{
            background:
              "conic-gradient(from 0deg, transparent 0%, #22D3EE 25%, transparent 50%, #A78BFA 75%, transparent 100%)",
          }}
        />
      </div>
      {/* Content */}
      <div className={cn("relative z-10 m-[1.5px] rounded-[10px] bg-[#080808]", className)}>
        {children}
      </div>
    </div>
  );
}
