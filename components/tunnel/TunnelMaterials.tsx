"use client";

import * as THREE from "three";

export type TunnelLayerId = "crust" | "mantle" | "outerCore" | "innerCore";

export const tunnelMaterials: Record<
  TunnelLayerId,
  {
    color: string;
    emissive: string;
    emissiveIntensity: number;
    roughness: number;
    metalness: number;
  }
> = {
  crust: {
    color: "#75604d",
    emissive: "#24160f",
    emissiveIntensity: 0.08,
    roughness: 0.95,
    metalness: 0.02,
  },
  mantle: {
    color: "#b94720",
    emissive: "#70200b",
    emissiveIntensity: 0.35,
    roughness: 0.82,
    metalness: 0.05,
  },
  outerCore: {
    color: "#e87516",
    emissive: "#a83c05",
    emissiveIntensity: 0.8,
    roughness: 0.4,
    metalness: 0.25,
  },
  innerCore: {
    color: "#ffd16b",
    emissive: "#d47a12",
    emissiveIntensity: 1.1,
    roughness: 0.3,
    metalness: 0.35,
  },
};

export function createTunnelMaterial(
  layer: TunnelLayerId,
): THREE.MeshStandardMaterial {
  const config = tunnelMaterials[layer];

  return new THREE.MeshStandardMaterial({
    color: config.color,
    emissive: config.emissive,
    emissiveIntensity: config.emissiveIntensity,
    roughness: config.roughness,
    metalness: config.metalness,
    side: THREE.DoubleSide,
  });
}
