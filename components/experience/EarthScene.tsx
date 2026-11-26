"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";

import EarthTunnel from "../tunnel/EarthTunnel";
import EarthLayers, { type LayerId } from "./EarthLayers";
import CameraJourney, { type JourneyStage } from "./CameraJourney";
import JourneyEffects from "./JourneyEffects";

type Props = {
  selectedLayer: LayerId | null;
  exploded: boolean;
  onSelect: (layer: LayerId) => void;

  journeyActive: boolean;
  journeyStage: JourneyStage;
  cameraLocked: boolean;

  resetToken: number;
  onResetComplete: () => void;
};

export default function EarthScene({
  selectedLayer,
  exploded,
  onSelect,
  journeyActive,
  journeyStage,
  cameraLocked,
  resetToken,
  onResetComplete,
}: Props) {
  return (
    <div className="absolute inset-0">
      <Canvas
        camera={{ position: [3.5, 1.8, 4.8], fov: 40 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#020817"]} />

        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={2.5} />
        <pointLight position={[-3, -2, 3]} intensity={2} color="#ff6b25" />

        <Stars
          radius={100}
          depth={60}
          count={3500}
          factor={3}
          fade
          speed={0.3}
        />

        {/* ✅ فقط یک بار EarthLayers — چه در حالت عادی چه در تونل */}
        <Suspense fallback={null}>
          <EarthLayers
            selectedLayer={selectedLayer}
            exploded={exploded}
            onSelect={onSelect}
          />
        </Suspense>

        {/* ✅ افکت‌ها داخل Suspense (چون احتمالاً texture async دارن) */}
        <Suspense fallback={null}>
          <JourneyEffects active={journeyActive} stage={journeyStage} />
        </Suspense>

        {/* ✅ تونل فقط وقتی journey فعاله */}
        {journeyActive && (
          <Suspense fallback={null}>
            <EarthTunnel active={journeyActive} stage={journeyStage} />
          </Suspense>
        )}

        <CameraJourney
          active={journeyActive}
          stage={journeyStage}
          resetToken={resetToken}
          onResetComplete={onResetComplete}
        />

        <OrbitControls
          enabled={!cameraLocked}
          enablePan={false}
          enableZoom
          enableRotate
          minDistance={0.32}
          maxDistance={7}
          rotateSpeed={0.65}
          zoomSpeed={0.7}
          autoRotate={!cameraLocked && !exploded}
          autoRotateSpeed={0.3}
        />
      </Canvas>
    </div>
  );
}
