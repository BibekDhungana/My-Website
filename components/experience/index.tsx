import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { experience } from "@/assets/data/data";
import Section from "@/components/section";

const Experience = () => (
  <Section id="experience" eyebrow="Experience" title="Where I have worked">
    <ol className="relative space-y-4 border-l border-line pl-6 md:pl-8">
      {experience.map((job, index) => (
        <li key={`${job.title}-${job.start}`} className="relative">
          <span
            aria-hidden
            className={`absolute top-8 -left-[29px] h-2.5 w-2.5 rounded-full md:-left-[37px] ${
              job.end === "Present"
                ? "bg-accent ring-4 ring-accent/20"
                : "bg-line"
            }`}
          />
          <details className="card group" open={index === 0}>
            <summary className="flex cursor-pointer list-none items-center gap-4 p-4 [&::-webkit-details-marker]:hidden">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white p-1">
                <Image
                  src={job.logo}
                  alt=""
                  sizes={job.cropLogo ? "400px" : "96px"}
                  className={
                    job.cropLogo
                      ? "h-full w-full object-cover"
                      : "max-h-full w-full object-contain"
                  }
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{job.title}</h3>
                  <span className="font-mono text-xs text-muted">
                    {job.start} – {job.end}
                  </span>
                </span>
                <span className="block text-sm text-muted">{job.company}</span>
              </span>
              <ChevronDown
                className="h-4 w-4 shrink-0 text-muted transition-transform group-open:rotate-180"
                aria-hidden
              />
            </summary>
            <ul className="list-disc space-y-1.5 pr-4 pb-5 pl-9 text-muted md:pl-24">
              {job.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </details>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
