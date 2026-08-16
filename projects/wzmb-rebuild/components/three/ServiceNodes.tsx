"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const COLORS = ["#5e6ad2", "#22d3ee", "#a78bfa"];

type NodeConfig = {
  radius: number;
  speed: number;
  phase: number;
  tilt: number;
  color: string;
};

/**
 * Three small orbiting nodes representing the three service pillars (Google
 * Ads, WordPress dev, reporting). Purely decorative background motion — the
 * actual service copy lives in the DOM Services section, not on these nodes.
 */
export function ServiceNodes() {
  const groupRefs = [useRef<THREE.Group>(null), useRef<THREE.Group>(null), useRef<THREE.Group>(null)];

  const configs: NodeConfig[] = useMemo(
    () => [
      { radius: 4.2, speed: 0.18, phase: 0, tilt: 0.4, color: COLORS[0] },
      { radius: 5.0, speed: -0.13, phase: 2.1, tilt: -0.3, color: COLORS[1] },
      { radius: 4.6, speed: 0.1, phase: 4.3, tilt: 0.15, color: COLORS[2] },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    configs.forEach((cfg, i) => {
      const group = groupRefs[i].current;
      if (!group) return;
      const angle = t * cfg.speed + cfg.phase;
      group.position.set(
        Math.cos(angle) * cfg.radius,
        Math.sin(angle * 0.6) * cfg.radius * cfg.tilt,
        Math.sin(angle) * cfg.radius,
      );
      group.rotation.y += 0.01;
    });
  });

  return (
    <>
      {configs.map((cfg, i) => (
        <group key={i} ref={groupRefs[i]}>
          <mesh>
            <icosahedronGeometry args={[0.22, 1]} />
            <meshStandardMaterial
              color={cfg.color}
              emissive={cfg.color}
              emissiveIntensity={1.1}
              roughness={0.3}
            />
          </mesh>
        </group>
      ))}
    </>
  );
}
