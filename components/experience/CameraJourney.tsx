"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";
import { Vector3, PerspectiveCamera } from "three";
import { gsap } from "gsap";
import type { JourneyStage } from "@/lib/journey-data";

export type { JourneyStage } from "@/lib/journey-data";

const destinations = [
  new Vector3(0, 0.12, 1.48),
  new Vector3(0, 0, 0.72),
  new Vector3(0, 0, 0.4),
  new Vector3(0, 0, 0.305),
];

const homePosition = new Vector3(3.5, 1.8, 4.8);

type Props = {
  stage: JourneyStage;
  active: boolean;
  resetToken: number;
  onResetComplete: () => void;
};

export default function CameraJourney({
  stage,
  active,
  resetToken,
  onResetComplete,
}: Props) {
  const { camera } = useThree();
  const perspectiveCamera = camera as PerspectiveCamera;

  useEffect(() => {
    let destination: Vector3 | null = null;
    let targetFov = 40;

    if (active) {
      destination = destinations[stage];
      targetFov = stage === 3 ? 46 : 40;
    } else if (resetToken > 0) {
      destination = homePosition;
      targetFov = 40;
    }

    if (!destination) return;

    gsap.killTweensOf(camera.position);
    gsap.killTweensOf(perspectiveCamera);

    const timeline = gsap.timeline({
      onComplete: () => {
        camera.lookAt(0, 0, 0);
        if (!active && resetToken > 0) {
          onResetComplete();
        }
      },
    });

    timeline.to(
      camera.position,
      {
        x: destination.x,
        y: destination.y,
        z: destination.z,
        duration: active ? 2.6 : 1.8,
        ease: "power3.inOut",
        onUpdate: () => camera.lookAt(0, 0, 0),
      },
      0,
    );

    timeline.to(
      perspectiveCamera,
      {
        fov: targetFov,
        duration: 2,
        ease: "power2.inOut",
        onUpdate: () => perspectiveCamera.updateProjectionMatrix(),
      },
      0,
    );

    return () => {
      timeline.kill();
    };
  }, [active, stage, resetToken, camera, perspectiveCamera, onResetComplete]);

  return null;
}
