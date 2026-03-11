"use client";

import React, { useEffect, useState } from "react";

import Hero from "@/components/hero/Index";
import Header from "@/components/header";
import About from "@/components/about";
import Experience from "@/components/experience";
import Education from "@/components/education";
import Skills from "@/components/skills";
import ResearchExperiences from "@/components/research";
import Publications from "@/components/publications";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import AirplaneScroll from "@/components/airplane/AirplaneScroll";
import SectionTransition from "@/components/airplane/SectionTransition";

const sections = [
  "hero",
  "about",
  "experience",
  "education",
  "research",
  "publications",
  "skills",
  "contact",
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[hsl(215,60%,12%)] via-[hsl(210,50%,20%)] to-[hsl(200,60%,30%)] text-foreground relative">
      {/* Airplane flying animation tied to scroll */}
      <AirplaneScroll />

      <Header sections={sections} activeSection={activeSection} />
      <main className="flex-1 relative z-10">
        <Hero />
        <SectionTransition>
          <About />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <Experience />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <Education />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <ResearchExperiences />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <Publications />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <Skills />
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <Contact />
        </SectionTransition>
      </main>
      <Footer />
    </div>
  );
}
