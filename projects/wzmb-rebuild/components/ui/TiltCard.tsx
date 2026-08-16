"use client";

import { useEffect, useRef, type ReactNode, type MouseEvent } from "react";
import gsap from "gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Mouse-tracked 3D tilt on a real DOM card (CSS `rotationX`/`rotationY` via
 * GSAP quickTo + `transformPerspective`) — gives pricing cards the
 * "interactive node" feel from the brief while the RM figures stay fully
 * selectable, accessible, real text (unlike putting them inside the WebGL
 * canvas).
 */
export function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const rotX = useRef<ReturnType<typeof gsap.quickTo> | null>(null);
  const rotY = useRef<ReturnType<typeof gsap.quickTo> | null>(null);

  useEffect(() => {
    if (!ref.current || reducedMotion) return;
    gsap.set(ref.current, { transformPerspective: 800 });
    rotX.current = gsap.quickTo(ref.current, "rotationX", { duration: 0.5, ease: "power3.out" });
    rotY.current = gsap.quickTo(ref.current, "rotationY", { duration: 0.5, ease: "power3.out" });
  }, [reducedMotion]);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotY.current?.(px * 14);
    rotX.current?.(-py * 14);
  };

  const handleLeave = () => {
    rotX.current?.(0);
    rotY.current?.(0);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
    >
      {children}
    </div>
  );
}
