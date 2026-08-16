"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { isWebGLAvailable } from "@/lib/webgl";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => <StaticFallback />,
});

/**
 * Flat CSS gradient standing in for the WebGL scene — shown while the R3F
 * bundle loads, and permanently for prefers-reduced-motion / no-WebGL
 * visitors. Keeps the same tone so there's no jarring swap.
 */
function StaticFallback() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 bg-bg-deep"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 30%, rgba(94,106,210,0.28), transparent 60%), linear-gradient(to bottom, #050506, #020203)",
      }}
    />
  );
}

export function CinematicBackground() {
  const reducedMotion = useReducedMotion();
  const [webglOk, setWebglOk] = useState(true);

  useEffect(() => {
    // WebGL support can only be probed client-side; default to `true` above
    // so we don't flash the fallback for the common case, then correct
    // after mount. Post-hydration update, not a hydration-time one.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebglOk(isWebGLAvailable());
  }, []);

  if (reducedMotion || !webglOk) {
    return <StaticFallback />;
  }

  return <Scene />;
}
