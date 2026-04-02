"use client";

import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";
import type { PodConfig } from "@/lib/store";
import { FINISH_DATA } from "@/lib/store";

const SIZE_FACTOR: Record<string, number> = {
  S: 0.9,
  M: 1.0,
  L: 1.12,
};

export default function PodModel({
  config,
  autoRotate = false,
}: {
  config: PodConfig;
  autoRotate?: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/pod.glb");

  // Clone, center, and auto-scale
  const { centeredScene, normalizedScale } = useMemo(() => {
    const cloned = scene.clone(true);
    const box = new THREE.Box3().setFromObject(cloned);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    cloned.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z);
    const scale = 3.2 / maxDim;
    return { centeredScene: cloned, normalizedScale: scale };
  }, [scene]);

  const finalScale = normalizedScale * SIZE_FACTOR[config.size];

  // Subtle idle rotation
  useFrame((_, delta) => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += delta * 0.04;
    }
  });

  // Only apply finish color when it's NOT the default (arctic).
  // For arctic, keep the model's original baked materials.
  useEffect(() => {
    if (config.finish === "arctic") return; // Keep original materials

    const finishColor = new THREE.Color(FINISH_DATA[config.finish].hex);

    centeredScene.traverse((child) => {
      if (!(child instanceof THREE.Mesh) || !child.material) return;
      const mat = child.material as THREE.MeshStandardMaterial;

      // Skip glass/transparent materials
      if (mat.transparent || mat.opacity < 0.9) return;

      mat.color.copy(finishColor);
      mat.needsUpdate = true;
    });
  }, [centeredScene, config.finish]);

  return (
    <group ref={groupRef} scale={finalScale} position={[0, -0.2, 0]}>
      <primitive object={centeredScene} />
    </group>
  );
}

useGLTF.preload("/models/pod.glb");
