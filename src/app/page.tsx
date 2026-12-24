import SelectiveFocus from "@/components/elements/CardContainer/Card";
import EvidenceGallery from "@/components/elements/EvidenceGallery/EvidenceGallery";
import FeaturedProj from "@/components/elements/FeaturedProj/FeaturedProj";
import HeroHeader from "@/components/elements/HeroHeader/HeroHeader";
import HomeHero from "@/components/elements/HomeHero/HomeHero";
import ProfessionalImpact from "@/components/elements/Impact/ProfessionalImpact";
import NewHome from "@/components/Layouts/NewHome/NewHome";
import Arrow from "@/components/ui/Arrow/Arrow";
import Line from "@/components/ui/Line/Line";
import ScrollFlow from "@/components/ui/ScrollFlow/ScrollFlow";
import SectionHeading from "@/components/ui/SectionHead/SectionHead";
import SectionLinkLine from "@/components/ui/SectionLinkLine/SectionLinkLine";

export default function Home() {
  return (
    <>

      {/* <HeroHeader /> */}
      <HomeHero />
      <Arrow />
      {/* <NewHome /> */}
      <ProfessionalImpact />

      <SectionLinkLine
        href="/about"
        label="View Evidence"
        eyebrow="BACK IT UP"
      />
      {/* <EvidenceGallery /> */}
      {/* <Arrow />
      <FeaturedProj />

      <SectionLinkLine
        href="/about"
        label="View Evidence"
        eyebrow="BACK IT UP"
      /> */}
      <Arrow />

      <ScrollFlow />

      <SectionLinkLine
        href="/about"
        label="View Evidence"
        eyebrow="BACK IT UP"
      />
      <Arrow />

      <SectionHeading
        number="03"
        eyebrow="Explore Pages"
        title="Professional "
        highlight="Journey."
        description="From electronics and network support to full-stack development and IoT integration."
        align="center"
      />
      <SelectiveFocus />
      <Arrow />

    </>
  );
}
