import type { Metadata } from "next";
import {
  about,
  education,
  experience,
  links,
  papers,
  profile,
  projects,
  skills,
} from "@/assets/data/data";
import { Authors, paperLocation } from "@/components/publications";
import { paperUrl } from "@/lib/bibtex";
import PrintButton from "./print-button";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${profile.name}, ${profile.role.toLowerCase()}.`,
  alternates: { canonical: "/cv" },
};

const Block = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => (
  <section className="mt-7">
    <h2 className="mb-3 border-b border-slate-300 pb-1 text-sm font-semibold tracking-widest text-sky-800 uppercase">
      {title}
    </h2>
    {children}
  </section>
);

const Entry = ({
  title,
  meta,
  date,
  children,
}: {
  title: string;
  meta: string;
  date: string;
  children?: React.ReactNode;
}) => (
  <div className="mb-3 break-inside-avoid">
    <div className="flex flex-wrap justify-between gap-x-4">
      <h3 className="font-semibold">{title}</h3>
      <span className="text-slate-600">{date}</span>
    </div>
    <p className="text-slate-600">{meta}</p>
    {children}
  </div>
);

const bare = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function CvPage() {
  return (
    <div className="container-page py-10 print:p-0">
      <div className="mx-auto mb-6 flex max-w-3xl flex-wrap gap-3 print:hidden">
        <PrintButton />
        <a
          href={links.cvPdf}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          PDF on Google Drive
        </a>
      </div>

      <article className="mx-auto max-w-3xl rounded-lg bg-white p-6 text-sm leading-relaxed text-slate-900 sm:p-10 print:max-w-none print:rounded-none print:p-0 print:text-[10.5pt]">
        <header>
          <h1 className="text-3xl font-bold">{profile.name}</h1>
          <p className="text-base">
            {profile.role} · {profile.position}
          </p>
          <ul className="mt-2 flex flex-wrap gap-x-4 text-slate-600">
            <li>{profile.location}</li>
            <li>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            <li>{profile.phone}</li>
            <li>
              <a href={links.linkedin}>{bare(links.linkedin)}</a>
            </li>
            <li>
              <a href={links.github}>{bare(links.github)}</a>
            </li>
            <li>
              <a href={links.scholar}>Google Scholar</a>
            </li>
          </ul>
        </header>

        <Block title="Summary">
          <p>{about.paragraphs[0]}</p>
        </Block>

        <Block title="Experience">
          {experience.map((job) => (
            <Entry
              key={`${job.title}-${job.start}`}
              title={job.title}
              meta={job.company}
              date={`${job.start} – ${job.end}`}
            >
              <ul className="list-disc pl-5">
                {job.roles.map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
            </Entry>
          ))}
        </Block>

        <Block title="Education">
          {education.map((item) => (
            <Entry
              key={item.title}
              title={item.title}
              meta={`${item.institution} · ${item.grade}`}
              date={item.date}
            >
              {item.dissertation && <p>Dissertation: {item.dissertation}</p>}
            </Entry>
          ))}
        </Block>

        <Block title="Research projects">
          {projects.map((project) => (
            <Entry
              key={project.title}
              title={project.title}
              meta={project.brief}
              date={project.period}
            />
          ))}
        </Block>

        <Block title="Publications">
          <ol className="list-decimal space-y-2 pl-5">
            {papers.map((paper) => (
              <li key={paper.id} className="break-inside-avoid">
                <Authors names={paper.authors} /> ({paper.year}). {paper.title}.{" "}
                <em>{paper.venue}</em>
                {paperLocation(paper) && `, ${paperLocation(paper)}`}.{" "}
                <a href={paperUrl(paper)} className="break-all text-sky-800 underline">
                  {paper.doi ? `doi:${paper.doi}` : "Online report"}
                </a>
              </li>
            ))}
          </ol>
        </Block>

        <Block title="Grants">
          {about.achievements.map((item) => (
            <Entry
              key={item.title}
              title={item.title}
              meta={item.detail}
              date={item.year}
            />
          ))}
        </Block>

        <Block title="Skills">
          <ul>
            {skills.map((group) => (
              <li key={group.title}>
                <strong>{group.title}:</strong> {group.items.join(", ")}
              </li>
            ))}
          </ul>
        </Block>
      </article>
    </div>
  );
}
