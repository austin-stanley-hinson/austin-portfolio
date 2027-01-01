import type { Notebook } from "./types";

// Notes, one notebook per book or subject.
//
// To add a section to an on-site notebook:
//   1. write content/notes/<slug>/<chapter>-<section>.md (e.g. 1-2.md),
//      starting at its first ## heading (the page supplies the title)
//   2. add { number: "1.2", title: "..." } to that chapter's sections,
//      adding the chapter if it's new
//
// For a chapter's master notes (a short revision page read first), write
// content/notes/<slug>/<chapter>-master.md and set masterNotes: true.
//
// For notes kept in a Google Doc, give href instead of chapters.
export const notebooks: Notebook[] = [
  {
    slug: "linear-algebra",
    title: "Linear Algebra",
    subject: "Mathematics",
    author: "Otto Bretscher",
    description: "Notes on linear algebra, starting from systems of equations.",
    source: {
      title: "Linear Algebra with Applications",
      authors: "Otto Bretscher",
    },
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
  {
    slug: "computer-networking",
    title: "Computer Networking",
    subject: "Computer Science",
    author: "James F. Kurose & Keith W. Ross",
    description: "Notes on how computers and networks communicate across the Internet.",
    source: {
      title: "Computer Networking: A Top-Down Approach",
      authors: "James Kurose and Keith Ross",
    },
    chapters: [
      {
        number: 1,
        title: "Computer Networks and the Internet",
        masterNotes: true,
        sections: [
          { number: "1.1", title: "What Is the Internet?" },
          { number: "1.2", title: "The Network Edge" },
          { number: "1.3", title: "The Network Core" },
          { number: "1.4", title: "Delay, Loss and Throughput in Packet-Switched Networks" },
          { number: "1.5", title: "Protocol Layers and Their Service Models" },
          { number: "1.6", title: "Networks Under Attack" },
          { number: "1.7", title: "History of Computer Networking and the Internet" },
        ],
      },
    ],
  },
];
