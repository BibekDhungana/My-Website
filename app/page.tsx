import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { links, papers, profile, research, education } from "@/assets/data/data";
import About from "@/components/about";
import { CaseStudyTeaser } from "@/components/case-study";
import Contact from "@/components/contact";
import Education from "@/components/education";
import Experience from "@/components/experience";
import Hero from "@/components/hero/Index";
import ProjectGrid from "@/components/projects";
import PaperCard from "@/components/publications";
import Section from "@/components/section";
import Skills from "@/components/skills";
import WindTunnel from "@/components/wind-tunnel";
import { jsonLd, siteDescription, siteUrl } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  description: siteDescription,
  jobTitle: "Assistant Professor",
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "Thapathali Campus, Tribhuvan University",
  },
  alumniOf: education[0].institution,
  email: `mailto:${profile.email}`,
  knowsAbout: research.interests,
  sameAs: [links.scholar, links.linkedin, links.github],
};

export default function Home() {
  const recent = papers.slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(person) }}
      />
      <Hero />
      <CaseStudyTeaser />
      <About />
      <Experience />
      <Section
        id="research"
        eyebrow="Projects"
        title="Research and builds"
        intro={research.summary}
        action={
          <Link href="/research" className="btn">
            Research page
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      >
        <ProjectGrid />
      </Section>
      <Section
        id="publications"
        eyebrow="Publications"
        title="Recent work"
        action={
          <Link href="/research#publications" className="btn">
            All {papers.length} publications
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        }
      >
        <ul className="grid gap-5 lg:grid-cols-2">
          {recent.map((paper) => (
            <li key={paper.id} className="grid">
              <PaperCard paper={paper} compact />
            </li>
          ))}
        </ul>
      </Section>
      <Education />
      <Skills />
      <Section
        id="wind-tunnel"
        eyebrow="Interactive"
        title="A wind tunnel in your browser"
        intro="Change the angle of attack, thickness and camber to see how the flow, surface pressure and lift respond. It solves potential flow around a Joukowski airfoil live."
      >
        <WindTunnel />
      </Section>
      <Contact />
    </>
  );
}
