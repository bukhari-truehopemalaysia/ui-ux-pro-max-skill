"use client";

import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";

gsap.registerPlugin(ScrollTrigger);

// One waypoint per section, roughly: hero, problem, differentiators,
// services, pricing, process, contact. The camera flies along the smooth
// curve through these points as the user scrolls the full page height —
// the "camera pushes forward along a predefined spline path" cinematic
// effect from the brief, built with Three.js's built-in CatmullRomCurve3
// (no external spline plugin needed).
const WAYPOINTS: [number, number, number][] = [
  [0, 0, 7],
  [1.6, 0.5, 4.4],
  [-1.9, -0.4, 2.6],
  [2.1, 0.6, 0.6],
  [-2.4, 0.1, -1.4],
  [1.3, -0.5, -3.2],
  [0, 0, -5.2],
];

export function ScrollCameraRig() {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(...WAYPOINTS[0]));
  const pointer = useRef({ x: 0, y: 0 });

  const curveRef = useRef(
    new THREE.CatmullRomCurve3(
      WAYPOINTS.map((p) => new THREE.Vector3(...p)),
      false,
      "catmullrom",
      0.5,
    ),
  );

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        targetPos.current.copy(curveRef.current.getPointAt(self.progress));
      },
    });

    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      trigger.kill();
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  // Mutating `camera` here is the documented R3F pattern: useFrame runs
  // outside React's render flow, so imperative mutation of three.js objects
  // (not React state) is the intended, performant escape hatch.
  /* eslint-disable react-hooks/immutability */
  useFrame(() => {
    const t = targetPos.current;
    camera.position.x += (t.x + pointer.current.x * 0.35 - camera.position.x) * 0.06;
    camera.position.y += (t.y - pointer.current.y * 0.35 - camera.position.y) * 0.06;
    camera.position.z += (t.z - camera.position.z) * 0.06;
    camera.lookAt(0, 0, 0);
  });
  /* eslint-enable react-hooks/immutability */

  return null;
}
