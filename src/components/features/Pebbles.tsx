"use client";

import { MOCK_PEBBLES } from "@/data/mock";

export function Pebbles() {
  return (
    <group position={[0, -0.48, 0]}>
      {MOCK_PEBBLES.map((pebble) => (
        <mesh
          key={pebble.id}
          position={[pebble.x, 0, pebble.z]}
          scale={pebble.scale}
        >
          <sphereGeometry args={[1, 8, 6]} />
          <meshStandardMaterial
            color="#D2B48C"
            roughness={0.9}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}
