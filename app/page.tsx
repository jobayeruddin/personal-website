import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { WorksRows } from "@/components/home/WorksRows";
import { AboutPanel } from "@/components/home/AboutPanel";
import { BentoExpertise } from "@/components/home/BentoExpertise";
import { Statement } from "@/components/home/Statement";
import { CertificatesSection } from "@/components/home/CertificatesSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { FeedbackSection } from "@/components/home/FeedbackSection";
import { LogoStrip } from "@/components/home/LogoStrip";
import { ContactPanel } from "@/components/home/ContactPanel";
import { Expertise } from "@/components/home/Expertise";
import { BentoExpertiseV2 } from "@/components/home/BentoExpertiseV2";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <WorksRows />
        <AboutPanel />
        {/* <Expertise /> */}
        {/* <BentoExpertise /> */}
        <BentoExpertiseV2 />
        <Statement />
        {/* <CertificatesSection /> */}
        {/* <SkillsSection /> */}
        {/* <FeedbackSection /> */}
        {/* <LogoStrip /> */}
        <ContactPanel />
      </main>
      <SiteFooter />
    </>
  );
}
