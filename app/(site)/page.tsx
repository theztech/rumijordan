import SectionConnect from "@/components/section-connect";
import SectionGallery from "@/components/section-gallery";
import SectionHero from "@/components/section-hero";
import SectionOurPhilosophy from "@/components/section-philosophy";
import SectionOurStory from "@/components/section-story";

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionOurStory />
      <SectionOurPhilosophy />
      <SectionGallery />
      <SectionConnect />
    </>
  );
}
