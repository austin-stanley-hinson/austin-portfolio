import type { Metadata } from "next";
import Link from "next/link";
import React from "react";
import SectionTitle from "@/components/Grimoire/SectionTitle";
import { getNoteSections, getNotebooks } from "@/lib/grimoire";
import type { Notebook } from "@/content/types";

export const metadata: Metadata = {
  title: "Notes",
  description: "My notes on the math and computer science I'm learning, written as I go.",
};

const SUBJECTS: Notebook["subject"][] = ["Computer Science", "Mathematics"];

export default function NotesPage() {
  const notebooks = getNotebooks();

  return (
    <div className="pt-10 sm:pt-16 pb-8">
      <h1 className="font-display text-5xl font-medium text-ink">Notes</h1>
      <p className="mt-3 mb-14 text-ink-soft">
        What I&apos;m learning, written out in my own words as I work through it,
        including the parts I got wrong at first.
      </p>

      <div className="space-y-16">
        {SUBJECTS.map((subject) => {
          const shelf = notebooks.filter((n) => n.subject === subject);
          if (shelf.length === 0) return null;
          return (
            <section key={subject}>
              <SectionTitle size="lg">{subject}</SectionTitle>
              <ul className="space-y-6">
                {shelf.map((n) => {
                  const count = getNoteSections(n.slug).filter((s) => !s.master).length;
                  return (
                    <li key={n.slug}>
                      <div className="flex items-baseline gap-2">
                        {n.href ? (
                          <a href={n.href} target="_blank" rel="noopener noreferrer" className="ink-link font-semibold">
                            {n.title} ↗
                          </a>
                        ) : (
                          <Link href={`/notes/${n.slug}`} className="ink-link font-semibold">
                            {n.title}
                          </Link>
                        )}
                        <span className="leader" aria-hidden="true" />
                        <span className="shrink-0 font-sans text-xs text-faded">
                          {n.href ? "google doc" : `${count} ${count === 1 ? "section" : "sections"}`}
                        </span>
                      </div>
                      {n.author && <p className="text-base italic text-faded">{n.author}</p>}
                      <p className="mt-1 text-base text-ink-soft">{n.description}</p>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
