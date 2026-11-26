"use client";

import * as THREE from "three";

type Props = {
  color?: string;
  intensity?: number;
};

export default function VolumetricLight({
  color = "#ff9b42",
  intensity = 0.12,
}: Props) {
  return (
    <group position={[0, 0, 0]}>
      <mesh rotation={[0, 0, Math.PI]}>
        <coneGeometry args={[0.7, 2.2, 48, 1, true]} />

        <meshBasicMaterial
          color={color}
          transparent
          opacity={intensity}
          side={THREE.DoubleSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      <pointLight color={color} intensity={1.5} distance={3} decay={2} />
    </group>
  );
}
