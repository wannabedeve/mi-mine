import SelectiveFocus from "@/components/Elements/CardContainer/Card";
import HomeHero from "@/components/Elements/HomeHero/HomeHero";
import Arrow from "@/components/ui/Arrow/Arrow";
import Line from "@/components/ui/Line/Line";
import ScrollFlow from "@/components/ui/ScrollFlow/ScrollFlow";
import SectionHeading from "@/components/ui/SectionHead/SectionHead";
import Image from "next/image";

export default function Home() {
  return (
    <>

      <HomeHero />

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
