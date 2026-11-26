"use client";

import { Sparkles } from "@react-three/drei";
import type { JourneyStage } from "./CameraJourney";

const colors = ["#9acbff", "#f0783a", "#ff9a30", "#ffe28a"];

type Props = {
  active: boolean;
  stage: JourneyStage;
};

export default function JourneyEffects({ active, stage }: Props) {
  if (!active) return null;

  const color = colors[stage];

  return (
    <group>
      <Sparkles
        count={stage === 0 ? 35 : stage === 1 ? 65 : stage === 2 ? 85 : 110}
        scale={stage === 0 ? 2.5 : 1.6}
        size={stage === 3 ? 5 : 3}
        speed={stage === 3 ? 0.25 : 0.8}
        color={color}
        noise={0.8}
      />

      <pointLight
        position={[0, 0, 0]}
        color={color}
        intensity={stage === 3 ? 4 : 2}
        distance={4}
      />
    </group>
  );
}
