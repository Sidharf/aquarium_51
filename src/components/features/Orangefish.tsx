"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Orangefish() {
  const groupRef = useRef<THREE.Group>(null);
  const offset = useRef(Math.random() * Math.PI * 2);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime + offset.current;
    groupRef.current.position.x = 0.5 + Math.sin(t * 0.4) * 0.15;
    groupRef.current.position.z = 0.5 + Math.cos(t * 0.35) * 0.12;
    groupRef.current.position.y = -0.2 + Math.sin(t * 0.2) * 0.05;
    groupRef.current.rotation.y = -Math.atan2(
      Math.cos(t * 0.35),
      Math.sin(t * 0.4)
    );
  });

  return (
    <group ref={groupRef} position={[0.6, -0.25, 0.5]}>
      <mesh>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial
          color="#FF8A65"
          roughness={0.5}
          metalness={0.1}
        />
      </mesh>
      <mesh position={[0.04, 0.01, 0]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      <mesh position={[0.04, -0.01, 0]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      <mesh position={[-0.06, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.03, 0.08, 8]} />
        <meshStandardMaterial color="#FF8A65" roughness={0.5} />
      </mesh>
    </group>
  );
}
