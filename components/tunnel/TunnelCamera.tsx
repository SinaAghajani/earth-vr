"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { PerspectiveCamera, Vector3 } from "three";
import { gsap } from "gsap";
import { type JourneyStage } from "@/components/experience/CameraJourney";
type Props = {
  stage: JourneyStage;
  active: boolean;
};

const positions = [
  new Vector3(0, 0.12, 1.48),
  new Vector3(0, 0, 0.72),
  new Vector3(0, 0, 0.4),
  new Vector3(0, 0, 0.305),
];

export default function TunnelCamera({ stage, active }: Props) {
  const { camera } = useThree();
  const perspectiveCamera = camera as PerspectiveCamera;

  useEffect(() => {
    if (!active) return;

    const destination = positions[stage];

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(perspectiveCamera);

    const timeline = gsap.timeline();

    timeline.to(camera.position, {
      x: destination.x,
      y: destination.y,
      z: destination.z,
      duration: 2.8,
      ease: "power3.inOut",
      onUpdate: () => camera.lookAt(0, 0, 0),
    });

    timeline.to(
      perspectiveCamera,
      {
        fov: stage === 3 ? 46 : 40,
        duration: 2.2,
        onUpdate: () => perspectiveCamera.updateProjectionMatrix(),
      },
      0,
    );

    return () => {
      timeline.kill();
    };
  }, [stage, active, camera, perspectiveCamera]);

  return null;
}
