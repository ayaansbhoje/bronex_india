import PageContent from "@/components/shared/PageContent";
import AboutHero from "@/components/about/AboutHero";
import CompanyHistory from "@/components/about/CompanyHistory";
import Mission from "@/components/about/Mission";
import Values from "@/components/about/Values";
import ResearchAndDevelopment from "@/components/about/ResearchAndDevelopment";
import Careers from "@/components/about/Careers";

export default function AboutView() {
  return (
    <PageContent className="
      about-page [--cornflower:#3962a4] [--about-gutter:clamp(18px,5.15vw,78px)]
      [--about-space:clamp(52px,7.2vw,108px)] [--about-ink-soft:#364e6d] [--about-radius:clamp(13px,1.3vw,20px)]
      flow-root isolate
    ">
      <AboutHero />
      <CompanyHistory />
      <Mission />
      <Values />
      <ResearchAndDevelopment />
      <Careers />
    </PageContent>
  );
}
