import { projects } from "@/assets/data/data";
import HashLink from "@/components/hash-link";

const ProjectGrid = () => (
  <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
    {projects.map((project) => (
      <li key={project.title} className="card flex flex-col p-6">
        <p className="flex justify-between gap-3 font-mono text-xs">
          <span className="text-muted">{project.period}</span>
          <span
            className={
              project.status === "Ongoing" ? "text-accent" : "text-muted"
            }
          >
            {project.status}
          </span>
        </p>
        <h3 className="mt-3 text-lg font-semibold">{project.title}</h3>
        <p className="mt-2 text-muted">{project.brief}</p>
        {project.highlights.length > 0 && (
          <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}
        {project.caseStudy && (
          <HashLink
            href={project.caseStudy}
            className="text-link mt-4 self-start text-sm"
          >
            Read the case study
          </HashLink>
        )}
        <ul className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);

export default ProjectGrid;
