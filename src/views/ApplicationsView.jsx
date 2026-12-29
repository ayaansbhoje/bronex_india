import PageContent from "@/components/shared/PageContent";
import ApplicationsHero from "@/components/applications/ApplicationsHero";
import SiteChallenges from "@/components/applications/SiteChallenges";
import WhyBronex from "@/components/applications/WhyBronex";
import IndustryExplorer from "@/components/applications/IndustryExplorer";
import ApplicationFAQs from "@/components/applications/ApplicationFAQs";
import ConnectWithUs from "@/components/home/ConnectWithUs";

export default function ApplicationsView() {
  return (
    <PageContent className="
      sectors-page [--sector-gutter:clamp(18px,5.15vw,78px)] [--sector-gap:clamp(64px,8vw,126px)]
      [--sector-ease:cubic-bezier(.22,.65,.22,1)] [background:white]
    ">
      <ApplicationsHero />
      <SiteChallenges />
      <WhyBronex />
      <IndustryExplorer />
      <ApplicationFAQs />
      <ConnectWithUs
        title="Tell us about your application."
        description="Where does the water start, and where does it need to go? Share your site details and our team will help you choose a pump and motor."
      />
    </PageContent>
  );
}
