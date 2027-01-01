import { promises as fs } from "fs";
import path from "path";
import { writeups } from "@/content/writeups";
import { bookshelf } from "@/content/bookshelf";
import { education, experience, site } from "@/content/site";
import { notes, projects } from "@/content/knowledge";
import { notebooks } from "@/content/notebooks";
import type { NoteChapter, NoteSection, Writeup } from "@/content/types";

// Single read path for all grimoire content. Pages and API routes both go
// through here, so the source (files today) can change without touching UI.

export type NumberedWriteup = Writeup & { number: number; numeral: string };

export function toRoman(n: number): string {
  const table: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
    [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let out = "";
  for (const [value, numeral] of table) {
    while (n >= value) {
      out += numeral;
      n -= value;
    }
  }
  return out;
}

export function getWriteups(): NumberedWriteup[] {
  return writeups.map((c, i) => ({ ...c, number: i + 1, numeral: toRoman(i + 1) }));
}

export function getWriteup(slug: string): NumberedWriteup | undefined {
  return getWriteups().find((c) => c.slug === slug);
}

const WRITEUP_DIR = path.join(process.cwd(), "content", "writeups");

// Returns the markdown body for an inscribed writeup, or null if the writeup
// is unwritten or its file is missing.
export async function getWriteupBody(slug: string): Promise<string | null> {
  const writeup = getWriteup(slug);
  if (!writeup || writeup.status !== "inscribed") return null;
  try {
    return await fs.readFile(path.join(WRITEUP_DIR, `${slug}.md`), "utf8");
  } catch {
    return null;
  }
}

// Heading text -> anchor id, shared by the contents list and the rendered h2s.
export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

// The writeup's ## headings, skipping anything inside code fences.
export function writeupSections(body: string) {
  const sections: { id: string; title: string }[] = [];
  let inFence = false;
  for (const line of body.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    else if (!inFence && line.startsWith("## ")) {
      const title = line.slice(3).replace(/[`*_]/g, "").trim();
      sections.push({ id: slugify(title), title });
    }
  }
  return sections;
}

// Counts the words a reader reads, leaving out display math, code blocks,
// illustration notes, HTML tags, link targets and table rules, so
// formula-heavy pages don't read as longer than they are. Inline math
// counts as one word.
export function readingMinutes(body: string) {
  const prose = body
    .replace(/\$\$[\s\S]*?\$\$/g, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/\$[^$\n]*\$/g, "x")
    .replace(/<\/?[a-zA-Z][^<>]*>/g, " ")
    .replace(/^\|[-| :]+\|$/gm, " ");
  const words = prose.split(/\s+/).filter((w) => /\w/.test(w)).length;
  return Math.max(1, Math.round(words / 230));
}

export function getBookshelf() {
  return bookshelf;
}

export function getProfile() {
  return { site, education, experience };
}

// Background the Ask guide uses that the pages don't show.
export function getKnowledge() {
  return { projects, notes };
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}

// ---- Notes ----

export function getNotebooks() {
  return notebooks;
}

export function getNotebook(slug: string) {
  return notebooks.find((n) => n.slug === slug);
}

// "1.1" -> "1-1", used in URLs and file names.
export function noteSectionSlug(number: string) {
  return number.replace(/\./g, "-");
}

export type PlacedNoteSection = NoteSection & {
  slug: string;
  chapter: NoteChapter;
  // True for a chapter's master notes, which come before its sections.
  master: boolean;
  // How the page is named in links: "1.1 What Is the Internet?" or
  // "Chapter 1 Master Notes".
  label: string;
};

// Every page of a notebook in reading order, each with its chapter: a
// chapter's master notes first (if it has them), then its sections.
export function getNoteSections(notebookSlug: string): PlacedNoteSection[] {
  const chapters = getNotebook(notebookSlug)?.chapters ?? [];
  return chapters.flatMap((chapter) => {
    const sections = chapter.sections.map((s) => ({
      ...s,
      slug: noteSectionSlug(s.number),
      chapter,
      master: false,
      label: `${s.number} ${s.title}`,
    }));
    if (!chapter.masterNotes) return sections;
    const master = {
      number: String(chapter.number),
      title: "Master Notes",
      slug: `${chapter.number}-master`,
      chapter,
      master: true,
      label: `Chapter ${chapter.number} Master Notes`,
    };
    return [master, ...sections];
  });
}

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

// Returns a section's markdown, or null if it isn't listed or has no file.
export async function getNoteBody(notebookSlug: string, sectionSlug: string): Promise<string | null> {
  if (!getNoteSections(notebookSlug).some((s) => s.slug === sectionSlug)) return null;
  try {
    return await fs.readFile(path.join(NOTES_DIR, notebookSlug, `${sectionSlug}.md`), "utf8");
  } catch {
    return null;
  }
}
