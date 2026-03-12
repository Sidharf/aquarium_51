"use client";

import { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { Waterline } from "./features/Waterline";
import { TankFilter } from "./features/TankFilter";
import { Shipwreck } from "./features/Shipwreck";
import { Bluefish } from "./features/Bluefish";
import { Orangefish } from "./features/Orangefish";
import { Pebbles } from "./features/Pebbles";
import { Plant } from "./features/Plant";

function TankGlass() {
  return (
    <mesh>
      <boxGeometry args={[2.4, 1.2, 1.4]} />
      <meshPhysicalMaterial
        color="#B3E5FC"
        transparent
        opacity={0.25}
        roughness={0.05}
        metalness={0.05}
        thickness={0.5}
        ior={1.33}
      />
    </mesh>
  );
}

function AquariumContent() {
  const [filterOn, setFilterOn] = useState(true);

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 2]} intensity={1.5} />
      <directionalLight position={[-1, 1, -1]} intensity={0.5} />
      <pointLight position={[0, 0.5, 0]} intensity={0.5} color="#5DA9FF" />
      <TankGlass />
      <Waterline />
      <TankFilter isOn={filterOn} onToggle={() => setFilterOn((v) => !v)} />
      <Shipwreck />
      <Bluefish />
      <Orangefish />
      <Pebbles />
      <Plant />
    </>
  );
}

export function AquariumScene() {
  return (
    <div className="h-full w-full min-h-[400px] bg-[#F7F9FB]">
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <AquariumContent />
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          minDistance={1.5}
          maxDistance={5}
        />
      </Canvas>
      <div className="absolute bottom-4 left-4 text-sm text-[#6B7280]">
        Click filter to toggle • Click blue fish • Drag plant
      </div>
    </div>
  );
}
