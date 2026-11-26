"use client";

import { type JourneyStage } from "@/components/experience/CameraJourney";
import TunnelGeometry from "./TunnelGeometry";
import TunnelLighting from "./TunnelLighting";
import TunnelParticles from "./TunnelParticles";

import LavaEffect from "../effects/LavaEffect";
import HeatDistortion from "../effects/HeatDistortion";
import DustParticles from "../effects/DustParticles";
import VolumetricLight from "../effects/VolumetricLight";

type Props = {
  active: boolean;
  stage: JourneyStage;
};

export default function EarthTunnel({ active, stage }: Props) {
  if (!active) return null;

  return (
    <group>
      {/* پوسته‌های برش‌خورده زمین */}
      <TunnelGeometry />

      {/* نورپردازی متناسب با عمق */}
      <TunnelLighting stage={stage} />

      {/* ذرات درخشان */}
      <TunnelParticles stage={stage} />

      {/* گردوغبار معلق */}
      <DustParticles
        count={stage === 0 ? 100 : 180}
        radius={1.5}
        color={stage >= 2 ? "#ffad62" : "#c6ddff"}
      />

      {/* افکت‌های حرارتی در عمق زمین */}
      {stage >= 2 && <HeatDistortion />}

      {/* افکت گدازه در ایستگاه‌های هسته */}
      {stage >= 2 && <LavaEffect />}

      {/* نور حجمی در عمق */}
      {stage >= 1 && (
        <VolumetricLight
          color={stage === 3 ? "#ffe18a" : "#ff8738"}
          intensity={0.1 + stage * 0.025}
        />
      )}
    </group>
  );
}
