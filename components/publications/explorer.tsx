"use client";

import { useState } from "react";
import { papers, type Paper } from "@/assets/data/data";
import PaperCard from "@/components/publications";

const filters: { value: Paper["type"] | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "journal", label: "Journal" },
  { value: "conference", label: "Conference" },
  { value: "report", label: "Report" },
];

const PublicationExplorer = () => {
  const [filter, setFilter] = useState<Paper["type"] | "all">("all");
  const shown = papers.filter((p) => filter === "all" || p.type === filter);
  const years = [...new Set(shown.map((p) => p.year))].sort((a, b) => b - a);

  return (
    <>
      <div
        role="group"
        aria-label="Filter publications by type"
        className="mb-8 flex flex-wrap gap-2"
      >
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className="chip hover:border-accent aria-pressed:border-accent aria-pressed:text-accent"
          >
            {label} (
            {value === "all"
              ? papers.length
              : papers.filter((p) => p.type === value).length}
            )
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {years.map((year) => (
          <div key={year} className="grid gap-4 md:grid-cols-[6rem_1fr]">
            <h3 className="font-mono text-2xl text-accent">{year}</h3>
            <ul className="space-y-4">
              {shown
                .filter((p) => p.year === year)
                .map((paper) => (
                  <li key={paper.id}>
                    <PaperCard paper={paper} heading="h4" />
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
};

export default PublicationExplorer;
