"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import PodModel from "./PodModel";
import type { PodConfig } from "@/lib/store";

function SceneContent({
  config,
  interactive = false,
}: {
  config: PodConfig;
  interactive?: boolean;
}) {
  const isDay = config.interiorLighting === "day";

  return (
    <>
      <PerspectiveCamera makeDefault fov={36} position={[5.7, 2.1, 5.7]} />

      <ambientLight intensity={isDay ? 0.44 : 0.22} color={isDay ? "#ffffff" : "#8899bb"} />
      <hemisphereLight
        intensity={isDay ? 0.8 : 0.18}
        color="#fff1da"
        groundColor="#1a1520"
      />
      <directionalLight
        castShadow
        color={isDay ? "#fff1da" : "#7fa0ff"}
        intensity={isDay ? 1.85 : 0.62}
        position={[5.2, 7.4, 3.2]}
        shadow-mapSize={[1024, 1024]}
      />
      <spotLight
        color={isDay ? "#ffd4b8" : "#8de4d4"}
        intensity={isDay ? 0.36 : 1.05}
        penumbra={0.62}
        position={[-5.2, 4.2, 5.4]}
      />

      <PodModel config={config} autoRotate={!interactive} />

      <ContactShadows
        blur={2.6}
        color={isDay ? "#1d1d1d" : "#000000"}
        far={5.4}
        opacity={isDay ? 0.32 : 0.6}
        position={[0, -0.98, 0]}
        scale={7}
      />

      <OrbitControls
        target={[0, 0, 0]}
        autoRotate={!interactive}
        autoRotateSpeed={0.38}
        enablePan={false}
        enableZoom={true}
        minDistance={4.3}
        maxDistance={8.2}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 1.95}
        dampingFactor={0.05}
        enableDamping
        rotateSpeed={0.5}
      />

      <Environment preset="city" background={false} environmentIntensity={0.78} />
    </>
  );
}

export default function PodScene({
  config,
  className = "",
  interactive = false,
}: {
  config: PodConfig;
  className?: string;
  interactive?: boolean;
}) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        shadows="soft"
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <SceneContent config={config} interactive={interactive} />
        </Suspense>
      </Canvas>
    </div>
  );
}
