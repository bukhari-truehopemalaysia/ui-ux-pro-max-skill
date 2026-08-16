"use client";

import type { ReactNode } from "react";
import { useLenis } from "@/lib/useLenis";
import { useReducedMotion } from "@/lib/useReducedMotion";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotion();
  useLenis(!reducedMotion);
  return <>{children}</>;
}
