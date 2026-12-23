import type { Paper } from "@/assets/data/data";

const escape = (value: string) => value.replace(/([&%$#_{}])/g, "\\$1");

const entryType = {
  journal: "article",
  conference: "inproceedings",
  report: "techreport",
} as const;

const venueField = {
  journal: "journal",
  conference: "booktitle",
  report: "institution",
} as const;

export const paperUrl = (paper: Paper) =>
  paper.doi ? `https://doi.org/${paper.doi}` : paper.url;

export function toBibtex(paper: Paper) {
  const fields: [string, string | undefined][] = [
    // Double braces stop BibTeX styles from lower-casing acronyms.
    ["title", `{${escape(paper.title)}}`],
    ["author", paper.authors.map(escape).join(" and ")],
    [venueField[paper.type], escape(paper.venue)],
    ["year", String(paper.year)],
    ["volume", paper.volume],
    ["number", paper.issue],
    ["pages", paper.pages?.replace("-", "--")],
    ["doi", paper.doi],
    ["url", paper.url],
  ];
  const body = fields
    .filter(([, value]) => value)
    .map(([key, value]) => `  ${key} = {${value}}`)
    .join(",\n");
  return `@${entryType[paper.type]}{${paper.id},\n${body}\n}`;
}
