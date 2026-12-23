import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { flyingWing, papers } from "@/assets/data/data";
import Section from "@/components/section";
import { paperUrl } from "@/lib/bibtex";

const Specs = ({ className }: { className: string }) => (
  <dl className={`grid grid-cols-2 gap-4 ${className}`}>
    {flyingWing.specs.map(({ label, value }) => (
      <div key={label} className="flex flex-col-reverse justify-end gap-1">
        <dt className="text-xs text-muted">{label}</dt>
        <dd className="font-mono text-xl font-semibold text-accent">{value}</dd>
      </div>
    ))}
  </dl>
);

/** Home page summary that leads with the real aircraft. */
export const CaseStudyTeaser = () => {
  const { image, alt } = flyingWing.stages.build;

  return (
    <Section
      id="flying-wing"
      eyebrow={flyingWing.eyebrow}
      title={flyingWing.title}
    >
      <div className="card grid overflow-hidden lg:grid-cols-[1.15fr_1fr]">
        <Image
          src={image}
          alt={alt}
          placeholder="blur"
          sizes="(min-width: 1024px) 600px, 100vw"
          className="aspect-[16/10] h-full w-full object-cover"
        />
        <div className="flex flex-col gap-6 p-6 md:p-8">
          <p className="text-muted">{flyingWing.summary}</p>
          <Specs className="sm:grid-cols-4 lg:grid-cols-2" />
          <Link
            href="/research#flying-wing"
            className="btn btn-primary mt-auto self-start"
          >
            See how it was made and flown
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </Section>
  );
};

const CaseStudy = () => {
  const article = papers.find((paper) => paper.id === flyingWing.paperId);
  const { design, simulate, build, fly } = flyingWing.stages;

  return (
    <Section
      id="flying-wing"
      eyebrow={flyingWing.eyebrow}
      title={flyingWing.title}
      intro={flyingWing.summary}
    >
      <Specs className="mb-8 border-y border-line py-6 sm:grid-cols-4" />
      <ol className="grid gap-5 md:grid-cols-2">
        {[design, simulate, build, fly].map((stage, index) => (
          <li key={stage.title} className="card overflow-hidden">
            <figure>
              <a
                href={stage.image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open full-size image: ${stage.caption}`}
                className="block bg-white"
              >
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className={`aspect-[16/10] w-full ${
                    stage === build ? "object-cover" : "object-contain p-2"
                  }`}
                />
              </a>
              <figcaption className="border-b border-line px-5 py-2 font-mono text-xs text-muted">
                {stage.caption}
              </figcaption>
            </figure>
            <div className="p-5">
              <h3 className="text-lg font-semibold">
                <span className="mr-2 font-mono text-accent">{index + 1}</span>
                {stage.title}
              </h3>
              <p className="mt-2 text-muted">{stage.text}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
        {flyingWing.thesisUrl && (
          <a
            href={flyingWing.thesisUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Read the thesis
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        )}
        {article && (
          <a
            href={paperUrl(article)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            Related journal article
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        )}
        <p className="text-sm text-muted">{flyingWing.credit}</p>
      </div>
    </Section>
  );
};

export default CaseStudy;
