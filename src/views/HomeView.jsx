import HomeContent from "@/components/home/HomeContent";
import HomeHero from "@/components/home/HomeHero";
import CompanyIntro from "@/components/home/CompanyIntro";
import PumpExplorer from "@/components/home/PumpExplorer";
import Products from "@/components/home/Products";
import Applications from "@/components/home/Applications";
import ExportMarkets from "@/components/home/ExportMarkets";
import Certifications from "@/components/home/Certifications";
import Manufacturing from "@/components/home/Manufacturing";
import ConnectWithUs from "@/components/home/ConnectWithUs";

export default function HomeView() {
  return (
    <HomeContent>
      <HomeHero />
      <CompanyIntro />
      <PumpExplorer />
      <Products />
      <Applications />
      <ExportMarkets />
      <Certifications />
      <Manufacturing />
      <ConnectWithUs />
    </HomeContent>
  );
}
