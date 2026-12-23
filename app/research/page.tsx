import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { links, papers, research } from "@/assets/data/data";
import CaseStudy from "@/components/case-study";
import FlutterLab from "@/components/flutter-lab";
import ProjectGrid from "@/components/projects";
import PublicationExplorer from "@/components/publications/explorer";
import Section from "@/components/section";
import { paperUrl } from "@/lib/bibtex";
import { jsonLd } from "@/lib/site";

export const metadata: Metadata = {
  title: "Research Work",
  description:
    "Research projects, publications and an interactive flutter model by Bibek Dhungana: aeroelasticity, UAV design and flight dynamics.",
  alternates: { canonical: "/research" },
};

const articles = {
  "@context": "https://schema.org",
  "@graph": papers.map((paper) => ({
    "@type": paper.type === "report" ? "Report" : "ScholarlyArticle",
    name: paper.title,
    author: paper.authors.map((name) => ({ "@type": "Person", name })),
    datePublished: String(paper.year),
    url: paperUrl(paper),
  })),
};

export default function ResearchPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articles) }}
      />
      <div className="relative overflow-hidden border-b border-line">
        <div aria-hidden className="blueprint absolute inset-0" />
        <div className="container-page relative py-16 md:py-20">
          <p className="eyebrow">Research Work</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
            Aircraft that bend, twist and still fly
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted">{research.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {research.interests.map((interest) => (
              <li key={interest} className="chip">
                {interest}
              </li>
            ))}
          </ul>
          <a
            href={links.scholar}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-8"
          >
            Google Scholar profile
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>

      <CaseStudy />
      <Section id="publications" eyebrow="Publications" title="Papers and reports">
        <PublicationExplorer />
      </Section>
      <Section id="projects" eyebrow="Projects" title="Research and builds">
        <ProjectGrid />
      </Section>
      <Section
        id="flutter"
        eyebrow="Interactive"
        title="Flutter lab"
        intro="Flutter is the self-excited vibration that can destroy a wing when bending and twisting feed each other. This textbook model, separate from the research above, lets you raise the airspeed past the flutter speed and watch it happen."
      >
        <FlutterLab />
      </Section>
    </>
  );
}
