import Navbar from "@/components/navbar/Navbar";
import HeroDesign from "@/components/market/HeroDesign";
import TopSelection from "@/components/market/TopSelection";
import CardGrid from "@/components/market/CardGrid";

export default function Home() {
  return (
    <div className="text-black overflow-hidden">
      <Navbar />
      <HeroDesign />

      <TopSelection />

      <CardGrid />
    </div>
  );
}
