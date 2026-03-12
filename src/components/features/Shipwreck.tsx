"use client";

import { useRef } from "react";
import * as THREE from "three";

export function Shipwreck() {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={[-0.6, -0.35, -0.4]} rotation={[0, 0.3, 0]}>
      <mesh>
        <boxGeometry args={[0.4, 0.15, 0.25]} />
        <meshStandardMaterial color="#8B4513" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0.08, 0.12, 0]}>
        <boxGeometry args={[0.2, 0.2, 0.1]} />
        <meshStandardMaterial color="#A0522D" roughness={0.7} metalness={0.1} />
      </mesh>
      <mesh position={[-0.15, 0.08, 0]} rotation={[0, 0, 0.2]}>
        <boxGeometry args={[0.25, 0.08, 0.12]} />
        <meshStandardMaterial color="#6B4423" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.02, 0.14]} rotation={[0, 0, 0]}>
        <planeGeometry args={[0.2, 0.05]} />
        <meshBasicMaterial color="#1F2933" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}
