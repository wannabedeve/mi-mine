import SelectiveFocus from "@/components/elements/CardContainer/Card";
import HeroHeader from "@/components/elements/HeroHeader/HeroHeader";
import HomeHero from "@/components/elements/HomeHero/HomeHero";
import Arrow from "@/components/ui/Arrow/Arrow";
import Line from "@/components/ui/Line/Line";
import ScrollFlow from "@/components/ui/ScrollFlow/ScrollFlow";
import SectionHeading from "@/components/ui/SectionHead/SectionHead";

export default function Home() {
  return (
    <>

      {/* <HeroHeader /> */}
      <HomeHero />
      {/* <Arrow /> */}


      <Arrow />

      <SectionHeading
        number="03"
        eyebrow="Technical Expertise"
        title="Technology With"
        highlight="Purpose."
        description="The tools, frameworks, and systems I use to turn ideas into reliable solutions."
        align="center"
      />
      <ScrollFlow />
      <Line />
      <Arrow />

      <SectionHeading
        number="03"
        eyebrow="Technical Expertise"
        title="Technology With"
        highlight="Purpose."
        description="The tools, frameworks, and systems I use to turn ideas into reliable solutions."
        align="center"
      />
      <SelectiveFocus />
      <Arrow />

    </>
  );
}
