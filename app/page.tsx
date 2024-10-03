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

const sections = [
  "hero",
  "about",
  "experience",
  "education",
  "skills",
  "research",
  "publications",
  "achievements",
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
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
      <Header sections={sections} activeSection={activeSection} />
      <main className="flex-1">
        <Hero />
        <About />
        <Experience />
        <Education />
        <ResearchExperiences />
        <Publications />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
