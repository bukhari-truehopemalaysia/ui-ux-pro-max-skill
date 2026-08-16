"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Magnetic hover wrapper: the child is pulled slightly toward the cursor on
 * hover via gsap.quickTo, snapping back with an elastic ease on leave — the
 * "Hover Micro-interaction (Complex)" pattern from the ui-ux-pro-max motion
 * data, used here on the primary CTAs.
 */
export function Magnetic({ children, strength = 0.35 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const quickToX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const quickToY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    if (!ref.current || reducedMotion) return;
    quickToX.current = gsap.quickTo(ref.current, "x", { duration: 0.4, ease: "elastic.out(1,0.4)" });
    quickToY.current = gsap.quickTo(ref.current, "y", { duration: 0.4, ease: "elastic.out(1,0.4)" });
  }, [reducedMotion]);

  if (reducedMotion) {
    return <div className="inline-block">{children}</div>;
  }

  return (
    <div
      ref={ref}
      className="inline-block"
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        quickToX.current?.((e.clientX - rect.left - rect.width / 2) * strength);
        quickToY.current?.((e.clientY - rect.top - rect.height / 2) * strength);
      }}
      onMouseLeave={() => {
        quickToX.current?.(0);
        quickToY.current?.(0);
      }}
    >
      {children}
    </div>
  );
}
