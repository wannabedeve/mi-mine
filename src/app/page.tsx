import SelectiveFocus from "@/components/elements/CardContainer/Card";
import FeaturedProj from "@/components/elements/FeaturedProj/FeaturedProj";
import HeroHeader from "@/components/elements/HeroHeader/HeroHeader";
import HomeHero from "@/components/elements/HomeHero/HomeHero";
import NewHome from "@/components/Layouts/NewHome/NewHome";
import Arrow from "@/components/ui/Arrow/Arrow";
import Line from "@/components/ui/Line/Line";
import ScrollFlow from "@/components/ui/ScrollFlow/ScrollFlow";
import SectionHeading from "@/components/ui/SectionHead/SectionHead";

export default function Home() {
  return (
    <>

      {/* <HeroHeader /> */}
      <HomeHero />
      <Arrow />
      {/* <NewHome /> */}
      <SectionHeading
        number="01"
        eyebrow="SELECTED WORK"
        title=" Explore applications and technical "
        highlight="projects."
        description="demonstrating my work across software development and connected systems."
        align="center"
      />
      <FeaturedProj />
      <Arrow />

      <SectionHeading
        number="02"
        eyebrow="Technical Expertise"
        title="TOTAL"
        highlight="EXPERIENCE."
        description="Software Development · IoT Systems · Networking."
        align="center"
      />
      <ScrollFlow />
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
