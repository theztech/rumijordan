import SectionHero from "@/components/section-hero";
import { SectionOurPhilosophy } from "@/components/section-philosophy";
import { SectionOurStory } from "@/components/section-story";

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionOurStory />
      <SectionOurPhilosophy />
    </>
  );
}
