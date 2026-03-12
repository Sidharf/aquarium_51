"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface TankFilterProps {
  isOn: boolean;
  onToggle: () => void;
}

export function TankFilter({ isOn, onToggle }: TankFilterProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-0.7, 0.2, -0.5]}
      onClick={onToggle}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
>
      <mesh>
        <cylinderGeometry args={[0.08, 0.1, 0.4, 16]} />
        <meshStandardMaterial
          color={isOn ? "#C0C0C0" : "#8B8B8B"}
          metalness={0.8}
          roughness={0.2}
          emissive={hovered ? "#FF8A65" : "#000000"}
          emissiveIntensity={hovered ? 0.2 : 0}
        />
      </mesh>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.2, 16]} />
        <meshStandardMaterial
          color="#A0A0A0"
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>
      <mesh position={[0, 0.35, 0]}>
        <boxGeometry args={[0.08, 0.06, 0.08]} />
        <meshStandardMaterial
          color={isOn ? "#4CD3A1" : "#6B7280"}
          metalness={0.5}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}
