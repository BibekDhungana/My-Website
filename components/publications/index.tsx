import { ArrowUpRight } from "lucide-react";
import { profile, type Paper } from "@/assets/data/data";
import CopyButton from "@/components/copy-button";
import { paperUrl, toBibtex } from "@/lib/bibtex";

export const paperTypeLabel = {
  journal: "Journal article",
  conference: "Conference paper",
  report: "Technical report",
} as const;

export const paperLocation = ({ volume, issue, pages }: Paper) =>
  [volume && `vol. ${volume}`, issue && `no. ${issue}`, pages && `pp. ${pages}`]
    .filter(Boolean)
    .join(", ");

export const Authors = ({ names }: { names: string[] }) =>
  names.map((name, index) => (
    <span key={name}>
      {index > 0 && ", "}
      {name === profile.name ? (
        <strong className="font-semibold">{name}</strong>
      ) : (
        name
      )}
    </span>
  ));

const PaperCard = ({
  paper,
  heading: Heading = "h3",
  compact = false,
}: {
  paper: Paper;
  heading?: "h3" | "h4";
  /** Hides the summary on small screens. */
  compact?: boolean;
}) => (
  <article className="card p-5 md:p-6">
    <p className="font-mono text-xs text-muted">
      {paper.year} · {paperTypeLabel[paper.type]}
    </p>
    <Heading className="mt-2 text-lg leading-snug font-semibold">
      <a
        href={paperUrl(paper)}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-accent"
      >
        {paper.title}
      </a>
    </Heading>
    <p className="mt-2 text-sm text-muted">
      <Authors names={paper.authors} />
    </p>
    <p className="mt-1 text-sm text-muted">
      <em>{paper.venue}</em>
      {paperLocation(paper) && `, ${paperLocation(paper)}`}
    </p>
    <p className={`mt-3 text-muted ${compact ? "max-sm:hidden" : ""}`}>
      {paper.brief}
    </p>
    <div className="mt-4 flex flex-wrap items-center gap-5">
      <a
        href={paperUrl(paper)}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link inline-flex items-center gap-1 text-sm"
      >
        {paper.doi ? "Read (DOI)" : "Read report"}
        <span className="sr-only">: {paper.title}</span>
        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
      </a>
      <CopyButton text={toBibtex(paper)} label="Copy BibTeX" />
    </div>
  </article>
);

export default PaperCard;
