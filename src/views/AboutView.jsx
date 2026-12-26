import PageContent from "@/components/shared/PageContent";
import AboutHero from "@/components/about/AboutHero";
import CompanyHistory from "@/components/about/CompanyHistory";
import Mission from "@/components/about/Mission";
import Values from "@/components/about/Values";
import ResearchAndDevelopment from "@/components/about/ResearchAndDevelopment";
import Careers from "@/components/about/Careers";

export default function AboutView() {
  return (
    <PageContent className="about-page">
      <AboutHero />
      <CompanyHistory />
      <Mission />
      <Values />
      <ResearchAndDevelopment />
      <Careers />
    </PageContent>
  );
}
