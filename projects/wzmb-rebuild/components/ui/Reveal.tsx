"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades/staggers its direct children up into view as the container scrolls
 * into the viewport ("Scroll Reveal — Standard" tier: staggered slide-up).
 * No-ops under prefers-reduced-motion, leaving children at their natural,
 * fully-visible state instead of animating them.
 */
export function Reveal({
  children,
  className = "",
  y = 28,
  stagger = 0.12,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
}) {
  const container = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      if (reducedMotion || !container.current) return;
      const items = container.current.children;
      if (!items.length) return;

      gsap.from(items, {
        opacity: 0,
        y,
        duration: 0.8,
        ease: "power3.out",
        stagger,
        scrollTrigger: {
          trigger: container.current,
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    },
    { scope: container, dependencies: [reducedMotion] },
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
