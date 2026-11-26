"use client";

import { type JourneyStage } from "@/components/experience/CameraJourney";

type Props = {
  stage: JourneyStage;
};

const lighting = [
  { color: "#b9dfff", intensity: 1.2 },
  { color: "#ff7438", intensity: 1.8 },
  { color: "#ff9b32", intensity: 2.5 },
  { color: "#ffe18a", intensity: 3.2 },
];

export default function TunnelLighting({ stage }: Props) {
  const current = lighting[stage];

  return (
    <group>
      <ambientLight intensity={0.55} />

      <directionalLight position={[4, 5, 5]} intensity={1.2} color="#ffffff" />

      <pointLight
        position={[0, 0, 0]}
        color={current.color}
        intensity={current.intensity}
        distance={5}
        decay={2}
      />

      <pointLight
        position={[0, 1.5, 1]}
        color={current.color}
        intensity={0.8}
        distance={3}
      />
    </group>
  );
}
