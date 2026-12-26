import PageContent from "@/components/shared/PageContent";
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
    <PageContent>
      <HomeHero />
      <CompanyIntro />
      <PumpExplorer />
      <Products />
      <Applications />
      <ExportMarkets />
      <Certifications />
      <Manufacturing />
      <ConnectWithUs />
    </PageContent>
  );
}
