"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Waterline() {
  const meshRef = useRef<THREE.Mesh>(null);
  const particlesRef = useRef<THREE.Points>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 2;
    positions[i * 3 + 1] = 0.4 + Math.random() * 0.1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
  }

  return (
    <group position={[0, 0.45, 0]}>
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <planeGeometry args={[2.2, 0.15]} />
        <meshStandardMaterial
          color="#5DA9FF"
          transparent
          opacity={0.5}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particleCount}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.02} color="#4CD3A1" transparent opacity={0.8} sizeAttenuation />
      </points>
    </group>
  );
}
