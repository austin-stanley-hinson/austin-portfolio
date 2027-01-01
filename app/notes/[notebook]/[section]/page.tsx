import "katex/dist/katex.min.css";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import Mark from "@/components/Grimoire/Mark";
import Prose from "@/components/Grimoire/Prose";
import {
  getNoteBody,
  getNoteSections,
  getNotebook,
  getNotebooks,
  readingMinutes,
  writeupSections,
} from "@/lib/grimoire";

type Props = { params: Promise<{ notebook: string; section: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotebooks().flatMap((n) =>
    getNoteSections(n.slug).map((s) => ({ notebook: n.slug, section: s.slug })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { notebook: notebookSlug, section: sectionSlug } = await params;
  const notebook = getNotebook(notebookSlug);
  const section = getNoteSections(notebookSlug).find((s) => s.slug === sectionSlug);
  if (!notebook || !section) return {};
  return {
    title: `${section.label} · ${notebook.title}`,
    description: notebook.description,
  };
}

export default async function NoteSectionPage({ params }: Props) {
  const { notebook: notebookSlug, section: sectionSlug } = await params;
  const notebook = getNotebook(notebookSlug);
  const sections = getNoteSections(notebookSlug);
  const at = sections.findIndex((s) => s.slug === sectionSlug);
  const body = await getNoteBody(notebookSlug, sectionSlug);
  if (!notebook || at === -1 || body === null) notFound();

  const section = sections[at];
  const prev = sections[at - 1];
  const next = sections[at + 1];
  const contents = writeupSections(body);

  return (
    <article className="pt-10 sm:pt-16 pb-8">
      <header className="text-center">
        <p className="smallcaps text-seal">
          <Link href={`/notes/${notebook.slug}`} className="hover:underline">
            {notebook.title}
          </Link>{" "}
          · chapter {section.chapter.number}
          {section.master && " · master notes"}
        </p>
        <h1 className="mt-2 font-display text-5xl font-medium leading-tight text-ink">
          <span className="text-seal">{section.number}</span>{" "}
          {section.master ? section.chapter.title : section.title}
        </h1>
        <p className="mt-3 font-sans text-sm text-faded">
          {section.master ? "The whole chapter, for quick revision" : notebook.description} ·{" "}
          {readingMinutes(body)} min read
        </p>
        <div className="flourish mt-8">
          <Mark className="h-4 w-4" />
        </div>
      </header>

      <div className="mx-auto max-w-[46rem]">
        {contents.length > 2 && (
          <nav aria-label="Contents" className="writeup-contents mt-10">
            <p className="smallcaps text-faded">contents</p>
            <ol>
              {contents.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="ink-link">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="writeup-body note-body mt-10 text-ink-soft">
          <Prose math>{body}</Prose>
        </div>

        <nav aria-label="Sections" className="mt-16 flex justify-between gap-6 border-t border-rule pt-6 font-sans text-sm">
          {prev ? (
            <Link href={`/notes/${notebook.slug}/${prev.slug}`} className="ink-link text-faded">
              ← {prev.label}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/notes/${notebook.slug}/${next.slug}`} className="ink-link text-right text-faded">
              {next.label} →
            </Link>
          )}
        </nav>
      </div>

      <p className="mt-10 text-center font-sans text-sm">
        <Link href={`/notes/${notebook.slug}`} className="ink-link text-faded">
          ← {notebook.title} contents
        </Link>
      </p>
    </article>
  );
}
