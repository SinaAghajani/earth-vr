"use client";

import * as THREE from "three";
import { useMemo } from "react";
import { createTunnelMaterial, type TunnelLayerId } from "./TunnelMaterials";

type LayerConfig = {
  id: TunnelLayerId;
  outerRadius: number;
  innerRadius: number;
};

const layerConfigs: LayerConfig[] = [
  { id: "crust", outerRadius: 1, innerRadius: 0.94 },
  { id: "mantle", outerRadius: 0.94, innerRadius: 0.52 },
  { id: "outerCore", outerRadius: 0.52, innerRadius: 0.27 },
  { id: "innerCore", outerRadius: 0.27, innerRadius: 0 },
];

function createShellGeometry(outerRadius: number, innerRadius: number) {
  const outer = new THREE.SphereGeometry(
    outerRadius,
    96,
    64,
    Math.PI / 4,
    Math.PI * 1.5,
  );

  if (innerRadius <= 0) return outer;

  const inner = new THREE.SphereGeometry(
    innerRadius,
    96,
    64,
    Math.PI / 4,
    Math.PI * 1.5,
  );

  // سطح داخلی با جهت نرمال معکوس
  const innerPosition = inner.getAttribute("position");
  const innerIndex = inner.getIndex();

  if (innerIndex) {
    const reversed: number[] = [];

    for (let i = 0; i < innerIndex.count; i += 3) {
      reversed.push(
        innerIndex.getX(i),
        innerIndex.getX(i + 2),
        innerIndex.getX(i + 1),
      );
    }

    inner.setIndex(reversed);
  }

  // ادغام سطح بیرونی و داخلی در یک هندسه
  const geometry = new THREE.BufferGeometry();

  const outerPositions = outer.getAttribute("position");
  const innerPositions = inner.getAttribute("position");

  const positions: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < outerPositions.count; i++) {
    positions.push(
      outerPositions.getX(i),
      outerPositions.getY(i),
      outerPositions.getZ(i),
    );
  }

  const outerCount = outerPositions.count;

  for (let i = 0; i < innerPositions.count; i++) {
    positions.push(
      innerPositions.getX(i),
      innerPositions.getY(i),
      innerPositions.getZ(i),
    );
  }

  const outerIndex = outer.getIndex();

  if (outerIndex) {
    for (let i = 0; i < outerIndex.count; i++) {
      indices.push(outerIndex.getX(i));
    }
  }

  const innerIndex2 = inner.getIndex();

  if (innerIndex2) {
    for (let i = 0; i < innerIndex2.count; i++) {
      indices.push(innerIndex2.getX(i) + outerCount);
    }
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3),
  );

  geometry.setIndex(indices);
  geometry.computeVertexNormals();

  outer.dispose();
  inner.dispose();

  return geometry;
}

function TunnelShell({ config }: { config: LayerConfig }) {
  const geometry = useMemo(
    () => createShellGeometry(config.outerRadius, config.innerRadius),
    [config.outerRadius, config.innerRadius],
  );

  const material = useMemo(() => createTunnelMaterial(config.id), [config.id]);

  return (
    <mesh geometry={geometry} material={material} castShadow receiveShadow />
  );
}

export default function TunnelGeometry() {
  return (
    <group rotation={[0.12, -0.25, 0]}>
      {layerConfigs.map((config) => (
        <TunnelShell key={config.id} config={config} />
      ))}
    </group>
  );
}
