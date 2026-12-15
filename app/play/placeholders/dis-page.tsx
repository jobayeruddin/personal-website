import Link from "next/link";

import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Section } from "@/components/ui/Section";
import { PlaceholderLab } from "@/components/ui/PlaceholderLab";

export default function PlaceholdersPlayPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Section size="xl" variant="default">
          <PlaceholderLab />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}