import type { Notebook } from "./types";

// Notes, one notebook per book or subject.
//
// To add a section to an on-site notebook:
//   1. write content/notes/<slug>/<chapter>-<section>.md (e.g. 1-2.md),
//      starting at its first ## heading (the page supplies the title)
//   2. add { number: "1.2", title: "..." } to that chapter's sections,
//      adding the chapter if it's new
//
// For notes kept in a Google Doc, give href instead of chapters.
export const notebooks: Notebook[] = [
  {
    slug: "linear-algebra",
    title: "Linear Algebra",
    subject: "Mathematics",
    author: "Otto Bretscher",
    description: "Reading notes on Otto Bretscher's Linear Algebra with Applications.",
    chapters: [
      {
        number: 1,
        title: "Linear Equations",
        sections: [
          { number: "1.1", title: "Systems of Linear Equations" },
          { number: "1.2", title: "Matrices, Vectors, and Gauss-Jordan Elimination" },
          { number: "1.3", title: "On the Solutions of Linear Systems and Matrix Algebra" },
        ],
      },
    ],
  },
];
