"use client";

import { Sparkles } from "@react-three/drei";
import { type JourneyStage } from "@/components/experience/CameraJourney";

type Props = {
  stage: JourneyStage;
};

const particleColors = ["#b8dfff", "#ff8b4a", "#ffad42", "#ffe7a3"];

export default function TunnelParticles({ stage }: Props) {
  return (
    <group>
      <Sparkles
        count={70 + stage * 25}
        scale={2.3}
        size={stage === 3 ? 4 : 2.5}
        speed={0.5 + stage * 0.15}
        color={particleColors[stage]}
        noise={1}
      />

      <Sparkles
        count={35}
        scale={1.3}
        size={2}
        speed={0.3}
        color="#ffffff"
        noise={0.6}
      />
    </group>
  );
}
