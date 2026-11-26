"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { Mesh } from "three";

export default function LavaEffect() {
  const lavaRef = useRef<Mesh>(null);
  const glowRef = useRef<Mesh>(null);

  useFrame(({ clock }) => {
    const time = clock.elapsedTime;

    if (lavaRef.current) {
      const pulse = 1 + Math.sin(time * 2.2) * 0.025;

      lavaRef.current.scale.setScalar(pulse);
      lavaRef.current.rotation.y = time * 0.12;
    }

    if (glowRef.current) {
      const pulse = 1 + Math.sin(time * 1.8) * 0.06;

      glowRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group>
      <mesh ref={lavaRef}>
        <sphereGeometry args={[0.265, 64, 64]} />

        <meshStandardMaterial
          color="#ffb52e"
          emissive="#ff6a00"
          emissiveIntensity={2.5}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      <mesh ref={glowRef} scale={1.18}>
        <sphereGeometry args={[0.265, 48, 48]} />

        <meshBasicMaterial
          color="#ff6a00"
          transparent
          opacity={0.12}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
