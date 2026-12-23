import assert from "node:assert/strict";
import { test } from "node:test";
import { toBibtex } from "./bibtex.ts";
import type { Paper } from "../assets/data/data";

const base: Paper = {
  id: "key2026",
  type: "journal",
  title: "Lift & Drag of a sUAV",
  authors: ["Ada Lovelace", "Bibek Dhungana"],
  venue: "Journal",
  year: 2026,
  pages: "10-19",
  doi: "10.1000/x_1",
  brief: "",
};

test("journal entry escapes LaTeX characters but leaves the DOI intact", () => {
  assert.equal(
    toBibtex(base),
    `@article{key2026,
  title = {{Lift \\& Drag of a sUAV}},
  author = {Ada Lovelace and Bibek Dhungana},
  journal = {Journal},
  year = {2026},
  pages = {10--19},
  doi = {10.1000/x_1}
}`
  );
});

test("entry type and venue field follow the publication type", () => {
  assert.match(
    toBibtex({ ...base, type: "conference" }),
    /^@inproceedings[\s\S]*booktitle = /
  );
  assert.match(
    toBibtex({ ...base, type: "report" }),
    /^@techreport[\s\S]*institution = /
  );
});
