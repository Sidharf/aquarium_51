import Link from "next/link";
import { AquariumScene } from "@/components/AquariumScene";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F7F9FB]">
      <nav className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur border-b border-[#E6EAF0]">
        <h1 className="text-xl font-display font-semibold text-[#1F2933]">
          Aquarium 51
        </h1>
        <Link
          href="/s1"
          className="rounded-full bg-[#3EC6B6] px-5 py-2 text-white font-medium hover:bg-[#35b0a2] transition-colors"
        >
          Enter Tank
        </Link>
      </nav>
      <div className="flex flex-col items-center justify-center min-h-[80vh] px-6">
        <h2 className="text-3xl font-display font-bold text-[#1F2933] mb-4">
          Interactive 3D Fish Tank
        </h2>
        <p className="text-[#6B7280] text-center max-w-lg mb-8">
          Explore a realistic aquarium with interactive elements. Click the tank
          filter, interact with the blue fish, and drag the plant.
        </p>
        <Link
          href="/s1"
          className="rounded-full bg-[#8B6DFF] px-8 py-3 text-white font-medium hover:bg-[#7a5de8] transition-colors"
        >
          View Aquarium
        </Link>
      </div>
    </main>
  );
}
