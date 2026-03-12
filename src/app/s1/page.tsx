import { AquariumScene } from "@/components/AquariumScene";
import Link from "next/link";

export default function S1Page() {
  return (
    <main className="relative min-h-screen">
      <nav className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between px-6 py-4 bg-white/60 backdrop-blur border-b border-[#E6EAF0]">
        <Link
          href="/"
          className="text-[#6B7280] hover:text-[#1F2933] transition-colors"
        >
          ← Home
        </Link>
        <h1 className="text-lg font-display font-semibold text-[#1F2933]">
          Fish Tank
        </h1>
        <div className="w-16" />
      </nav>
      <div className="h-[calc(100vh-4rem)] mt-0">
        <AquariumScene />
      </div>
    </main>
  );
}
