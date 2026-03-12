"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Bluefish() {
  const groupRef = useRef<THREE.Group>(null);
  const [clicked, setClicked] = useState(false);
  const clickTime = useRef(0);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    if (clicked && t - clickTime.current > 3) {
      setClicked(false);
    }
    const wriggle = clicked ? Math.sin(t * 20) * 0.1 : 0;
    groupRef.current.position.x = Math.sin(t * 0.3) * 0.3 + wriggle * 0.5;
    groupRef.current.position.z = Math.cos(t * 0.25) * 0.2;
    groupRef.current.position.y = Math.sin(t * 0.2) * 0.1;
    groupRef.current.rotation.y = -Math.atan2(
      Math.cos(t * 0.25),
      Math.sin(t * 0.3)
    );
    if (clicked) {
      groupRef.current.rotation.z = Math.sin(t * 15) * 0.3;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0, 0]}
      onClick={() => {
        setClicked(true);
        clickTime.current = performance.now() / 1000;
      }}
    >
      <mesh>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshStandardMaterial
          color="#1E3A5F"
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[0.06, 0.02, 0]} rotation={[0, 0, -0.3]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#FFD700" roughness={0.5} />
      </mesh>
      <mesh position={[0.06, -0.02, 0]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.04, 8, 8]} />
        <meshStandardMaterial color="#FFD700" roughness={0.5} />
      </mesh>
      <mesh position={[-0.08, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <coneGeometry args={[0.04, 0.12, 8]} />
        <meshStandardMaterial color="#FFD700" roughness={0.5} />
      </mesh>
    </group>
  );
}
