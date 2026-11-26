"use client";

import * as THREE from "three";

export type LayerId = "crust" | "mantle" | "outerCore" | "innerCore";

type Props = {
  selectedLayer: LayerId | null;
  exploded: boolean;
  onSelect: (layer: LayerId) => void;
};

const layers = [
  {
    id: "crust" as const,
    radius: 1,
    color: "#75604d",
    emissive: "#38251a",
    position: -0.48,
  },
  {
    id: "mantle" as const,
    radius: 0.87,
    color: "#d85c22",
    emissive: "#78240c",
    position: -0.16,
  },
  {
    id: "outerCore" as const,
    radius: 0.52,
    color: "#ff9b27",
    emissive: "#a84700",
    position: 0.16,
  },
  {
    id: "innerCore" as const,
    radius: 0.27,
    color: "#ffe28a",
    emissive: "#d58a19",
    position: 0.48,
  },
];

export default function EarthLayers({
  selectedLayer,
  exploded,
  onSelect,
}: Props) {
  return (
    <group rotation={[0.15, -0.25, 0]}>
      {layers.map((layer) => {
        const selected = selectedLayer === layer.id;

        return (
          <group
            key={layer.id}
            position={[exploded ? layer.position : 0, 0, 0]}
          >
            <mesh
              onClick={(event) => {
                event.stopPropagation();
                onSelect(layer.id);
              }}
            >
              <sphereGeometry
                args={[layer.radius, 96, 96, Math.PI / 4, Math.PI * 1.5]}
              />

              <meshStandardMaterial
                color={layer.color}
                emissive={layer.emissive}
                emissiveIntensity={selected ? 0.65 : 0.18}
                roughness={0.78}
                metalness={0.08}
                side={THREE.DoubleSide}
              />
            </mesh>

            {selected && (
              <mesh scale={1.012}>
                <sphereGeometry
                  args={[layer.radius, 96, 96, Math.PI / 4, Math.PI * 1.5]}
                />
                <meshBasicMaterial
                  color="#ffffff"
                  wireframe
                  transparent
                  opacity={0.12}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}
