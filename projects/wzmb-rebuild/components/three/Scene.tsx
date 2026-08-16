"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Preload } from "@react-three/drei";
import { DataSphere } from "./DataSphere";
import { ServiceNodes } from "./ServiceNodes";
import { ScrollCameraRig } from "./ScrollCameraRig";

export function Scene() {
  return (
    <div className="fixed inset-0 -z-10" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
        camera={{ position: [0, 0, 7], fov: 55, near: 0.1, far: 100 }}
      >
        <color attach="background" args={["#020203"]} />
        <fog attach="fog" args={["#020203", 8, 22]} />
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 5, 5]} intensity={1.2} color="#5e6ad2" />
        <pointLight position={[-5, -3, -5]} intensity={0.9} color="#22d3ee" />
        <Suspense fallback={null}>
          <DataSphere />
          <ServiceNodes />
          <Preload all />
        </Suspense>
        <ScrollCameraRig />
      </Canvas>
    </div>
  );
}

export default Scene;
