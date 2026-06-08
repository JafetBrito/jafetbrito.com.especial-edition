/**
 * Card3D — mouse-tracked 3D tilt with depth. (Aceternity "3d-card-effect".)
 * <CardContainer><CardBody><CardItem translateZ={50}>...</CardItem></CardBody></CardContainer>
 */
import { useRef, type ReactNode, type ElementType } from "react";
import { cn } from "../../lib/utils";

export function CardContainer({ children, className, containerClassName }: {
  children: ReactNode; className?: string; containerClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / 18;
    const y = (e.clientY - r.top - r.height / 2) / 18;
    el.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = "rotateY(0deg) rotateX(0deg)"; };

  return (
    <div className={cn("flex items-center justify-center", containerClassName)} style={{ perspective: "1200px" }}>
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        className={cn("relative transition-transform duration-200 ease-out h-full w-full", className)}
        style={{ transformStyle: "preserve-3d" }}
      >
        {children}
      </div>
    </div>
  );
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("[transform-style:preserve-3d] h-full w-full", className)}>{children}</div>;
}

export function CardItem({
  children, className, translateZ = 0, as: Tag = "div",
}: {
  children: ReactNode; className?: string; translateZ?: number; as?: ElementType;
}) {
  return (
    <Tag className={className} style={{ transform: `translateZ(${translateZ}px)` }}>
      {children}
    </Tag>
  );
}
