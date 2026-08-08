"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";
import { sceneColors } from "./scene-colors";

function Bean() {
  const ref = useRef<Mesh>(null);
  useFrame(({ clock }) => { if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.08; });
  return (
    <mesh ref={ref} scale={[2.2, 3.3, 1.3]} rotation={[0.15, 0.5, 0.42]}>
      <sphereGeometry args={[1, 48, 48]} />
      <meshStandardMaterial color={sceneColors.surfaceRaised} roughness={0.8} metalness={0.05} />
    </mesh>
  );
}

export default function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 z-1" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 7], fov: 42 }} gl={{ alpha: true, antialias: true }} fallback={null}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[4, 5, 6]} intensity={2.2} color={sceneColors.accent} />
        <Bean />
      </Canvas>
    </div>
  );
}
