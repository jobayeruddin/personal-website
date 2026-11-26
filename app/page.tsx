import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { HowIWork } from "@/components/home/HowIWork";
import { Capabilities } from "@/components/home/Capabilities";
import { AboutIntro } from "@/components/home/AboutIntro";
import { PlayInvite } from "@/components/home/PlayInvite";
import { ContactBlock } from "@/components/home/ContactBlock";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <SelectedWork />
        <HowIWork />
        <Capabilities />
        <AboutIntro />
        <PlayInvite />
        <ContactBlock />
      </main>
      <SiteFooter />
    </>
  );
}
