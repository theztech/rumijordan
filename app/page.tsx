"use client";
import SectionAbout from "@/components/SectionAbout";
import SectionConnect from "@/components/SectionConnect";
import SectionGallery from "@/components/SectionGallery";
import SectionHero from "@/components/SectionHero";
import SectionPhilosophy from "@/components/SectionPhilosophy";

export default function Home() {
  return (
    <>
      <SectionHero />
      <SectionAbout />
      <SectionPhilosophy />
      <SectionGallery />
      <SectionConnect />
    </>
  );
}
