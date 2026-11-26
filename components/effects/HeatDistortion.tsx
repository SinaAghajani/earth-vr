"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const vertexShader = `
  varying vec2 vUv;

  void main() {
    vUv = uv;

    gl_Position = projectionMatrix
      * modelViewMatrix
      * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float wave = sin(vUv.y * 22.0 + uTime * 2.0);
    float wave2 = sin(vUv.x * 18.0 - uTime * 1.5);

    float distortion = (wave + wave2) * 0.5;

    vec3 color = mix(
      vec3(1.0, 0.25, 0.02),
      vec3(1.0, 0.75, 0.25),
      vUv.y
    );

    float alpha = 0.045 + abs(distortion) * 0.035;

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function HeatDistortion() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = clock.elapsedTime;
    }
  });

  return (
    <mesh scale={1.015}>
      <sphereGeometry args={[0.52, 64, 64]} />

      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={{
          uTime: { value: 0 },
        }}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
