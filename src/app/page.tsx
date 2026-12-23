import { SnowfallCanvas } from "@/components/SnowfallCanvas";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExploreSection } from "@/components/ExploreSection";
import { RankCollectionSection } from "@/components/RankCollectionSection";
import { RankStoreSection } from "@/components/RankStoreSection";
import { CratesSection } from "@/components/CratesSection";
import { LaunchSection } from "@/components/LaunchSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full bg-[#020612] text-[#ecf6ff]">
      {/* Top icy scroll progress bar */}
      <ScrollProgressBar />

      {/* Fixed multi-depth snowfall across the entire experience */}
      <SnowfallCanvas />

      <Navbar />

      <HeroSection />
      <ExploreSection />
      <RankCollectionSection />
      <RankStoreSection />
      <CratesSection />
      <LaunchSection />
      <Footer />
    </main>
  );
}
