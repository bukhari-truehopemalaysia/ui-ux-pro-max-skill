"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const ACCENT = "#5e6ad2";
const ACCENT_2 = "#22d3ee";

/**
 * The hero's central "data core": a softly glowing glassmorphic sphere with
 * two slow-rotating wireframe orbit rings and a drifting particle field —
 * all procedural (no external .glb/.gltf models), per the agreed approach.
 */
export function DataSphere() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ringGroupA = useRef<THREE.Group>(null);
  const ringGroupB = useRef<THREE.Group>(null);

  const ringGeometry = useMemo(() => new THREE.TorusGeometry(2.6, 0.006, 8, 128), []);
  const ringGeometry2 = useMemo(() => new THREE.TorusGeometry(3.2, 0.006, 8, 128), []);

  useFrame((_, delta) => {
    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.08;
      coreRef.current.rotation.x += delta * 0.02;
    }
    if (ringGroupA.current) ringGroupA.current.rotation.z += delta * 0.06;
    if (ringGroupB.current) ringGroupB.current.rotation.x += delta * -0.04;
  });

  return (
    <group>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[1.4, 6]} />
        <MeshDistortMaterial
          color={ACCENT}
          emissive={ACCENT}
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.1}
          transmission={0.55}
          thickness={1.2}
          distort={0.28}
          speed={1.4}
          transparent
          opacity={0.9}
        />
      </mesh>

      <group ref={ringGroupA} rotation={[Math.PI / 3, 0, 0]}>
        <mesh geometry={ringGeometry}>
          <meshBasicMaterial color={ACCENT} transparent opacity={0.35} />
        </mesh>
      </group>
      <group ref={ringGroupB} rotation={[0, 0, Math.PI / 4]}>
        <mesh geometry={ringGeometry2}>
          <meshBasicMaterial color={ACCENT_2} transparent opacity={0.22} />
        </mesh>
      </group>

      <Sparkles count={160} scale={[9, 6, 9]} size={2.2} speed={0.25} opacity={0.6} color={ACCENT_2} />
      <Sparkles count={80} scale={[6, 4, 6]} size={1.4} speed={0.15} opacity={0.5} color={ACCENT} />
    </group>
  );
}
