import { FrostExperienceShell } from "@/components/FrostExperienceShell";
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
      <FrostExperienceShell />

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
