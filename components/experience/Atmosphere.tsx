"use client";

import * as THREE from "three";

export default function Atmosphere() {
  return (
    <mesh scale={1.035}>
      <sphereGeometry args={[1, 96, 96]} />
      <meshBasicMaterial
        color="#318bff"
        transparent
        opacity={0.16}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}
