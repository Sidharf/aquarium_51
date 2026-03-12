"use client";

import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Plant() {
  const groupRef = useRef<THREE.Group>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, z: 0 });
  const [swing, setSwing] = useState(0);
  const lastDragRef = useRef({ x: 0, z: 0 });

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    const sway = Math.sin(t * 0.8) * 0.05;
    const elasticSwing = swing * Math.exp(-t * 2);
    setSwing(elasticSwing * 0.95);
    groupRef.current.rotation.z = sway + elasticSwing;
  });

  return (
    <group
      ref={groupRef}
      position={[0.65 + dragOffset.x, -0.4 + Math.abs(dragOffset.z) * 0.2, 0.5 + dragOffset.z]}
      onPointerDown={(e) => {
        e.stopPropagation();
        lastDragRef.current = { x: e.point.x, z: e.point.z };
      }}
      onPointerMove={(e) => {
        if (e.buttons) {
          const dx = e.point.x - lastDragRef.current.x;
          const dz = e.point.z - lastDragRef.current.z;
          setDragOffset((p) => ({ x: p.x + dx * 2, z: p.z + dz * 2 }));
          setSwing(-Math.sign(dz) * 0.5);
          lastDragRef.current = { x: e.point.x, z: e.point.z };
        }
      }}
      onPointerUp={() => {
        setSwing(-0.4);
      }}
    >
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.02, 0.04, 0.35, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.7} metalness={0} />
      </mesh>
      <mesh position={[0.08, 0.25, 0]} rotation={[0, 0, 0.3]}>
        <sphereGeometry args={[0.06, 8, 8]} />
        <meshStandardMaterial color="#2E8B57" roughness={0.6} metalness={0} />
      </mesh>
      <mesh position={[-0.06, 0.32, 0.03]} rotation={[0, 0, -0.2]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#3CB371" roughness={0.6} metalness={0} />
      </mesh>
      <mesh position={[0.05, 0.38, -0.02]} rotation={[0, 0, 0.15]}>
        <sphereGeometry args={[0.055, 8, 8]} />
        <meshStandardMaterial color="#228B22" roughness={0.6} metalness={0} />
      </mesh>
    </group>
  );
}
