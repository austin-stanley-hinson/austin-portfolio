// Shapes for everything the grimoire renders. The API routes under
// app/api return these same shapes, so swapping the content files for a
// CMS or database later only means changing lib/grimoire.ts.

export type Writeup = {
  slug: string;
  title: string;
  // One line shown in the table of contents.
  summary: string;
  // "inscribed" writeups are published and need content/writeups/<slug>.md.
  // "being-written" writeups show as blank pages and are not linked.
  status: "inscribed" | "being-written";
  // ISO date (YYYY-MM-DD). Required once inscribed.
  date?: string;
  tags?: string[];
  // Shown beside the writeup even before it's written (live site, repo).
  links?: { label: string; href: string }[];
};

export type ShelfLinkKind = "source" | "notes" | "paper" | "wiki";

export type ShelfEntry = {
  title: string;
  author?: string;
  links: Partial<Record<ShelfLinkKind, string>>;
  // "reading" = in progress, "read" = finished, "notes-wip" = finished but
  // notes still being written.
  status?: "reading" | "read" | "notes-wip";
  // Marks the entry shown as "currently studying" on the cover.
  current?: boolean;
  comment?: string;
};

export type ShelfSection = {
  title: "Textbooks & Readings" | "Mathematics" | "Tools" | "Concepts";
  entries: ShelfEntry[];
};

export type ExperienceEntry = {
  // Omit when the dates aren't settled; the entry renders without them.
  period?: string;
  title: string;
  org: string;
  // Square org logo under public/, shown beside the entry.
  logo?: string;
  description: string;
  tags: string[];
  // Evidence shown next to the entry (live site, repo, paper).
  links?: { label: string; href: string }[];
};

export type Education = {
  school: string;
  degree: string;
  graduation: string;
  coursework: string[];
};

// Projects and facts the Ask guide knows about but the site doesn't show.
export type Project = {
  name: string;
  summary: string;
  stack: string[];
  links: { label: string; href: string }[];
};

// A section of a notebook. Its markdown lives at
// content/notes/<notebook slug>/<number with "." as "-">.md, e.g. 1-1.md.
export type NoteSection = {
  // "1.1"
  number: string;
  title: string;
};

export type NoteChapter = {
  number: number;
  title: string;
  // A short revision page for the whole chapter, read before its sections.
  // Its markdown lives at content/notes/<notebook slug>/<chapter>-master.md.
  masterNotes?: boolean;
  sections: NoteSection[];
};

// A body of notes on one book or subject. Either written here as markdown
// (chapters) or kept elsewhere, such as a Google Doc (href).
export type Notebook = {
  slug: string;
  title: string;
  subject: "Mathematics" | "Computer Science";
  author?: string;
  description: string;
  // The main resource the notes were read alongside, credited once on the
  // notebook page rather than in every section.
  source?: { title: string; authors: string };
  // Set for notes kept off-site; the notebook then links out instead of
  // having pages here.
  href?: string;
  chapters?: NoteChapter[];
};
