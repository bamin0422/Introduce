"use client";
import Hero from "@web/components/Hero";
import Nav from "@web/components/Nav";
import WorkSection from "@web/components/WorkSection";
import ProjectsSection from "@web/components/ProjectsSection/index";
import AboutSection from "@web/components/AboutSection";
import AboutMeSection from "@web/components/AboutMeSection";
import OfficeEntry from "@web/components/OfficeEntry";
import AwardsSection from "@web/components/AwardsSection";
import SkillsSection from "@web/components/SkillsSection";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <div className="mx-auto max-w-5xl space-y-20 px-6 pb-24 pt-12 md:space-y-28 md:pt-24">
        <AboutMeSection />
        <OfficeEntry />
        <WorkSection />
        <ProjectsSection />
        <AwardsSection />
        <SkillsSection />
        <AboutSection />
      </div>
    </main>
  );
}
