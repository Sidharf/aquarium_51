// Mock data for aquarium_51 - localhost only, no backend

export const MOCK_FISH = [
  { id: "orange-1", name: "Nemo", type: "clownfish", color: "#FF8A65" },
  { id: "blue-1", name: "Blue", type: "bluefish", color: "#1E3A5F" },
];

export const MOCK_TANK_FILTER = {
  isOn: true,
  scumLevel: 0,
};

export const MOCK_PEBBLES = Array.from({ length: 12 }, (_, i) => ({
  id: `pebble-${i}`,
  x: (Math.random() - 0.5) * 2,
  z: (Math.random() - 0.5) * 2,
  scale: 0.05 + Math.random() * 0.08,
}));

export const MOCK_PLANT_POSITION = { x: 0.6, z: 0.6 };
