import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import Mark from "@/components/Grimoire/Mark";
import SectionTitle from "@/components/Grimoire/SectionTitle";
import { getNoteSections, getNotebook, getNotebooks } from "@/lib/grimoire";

type Props = { params: Promise<{ notebook: string }> };

export const dynamicParams = false;

// Notebooks kept off-site (href) have no pages here.
export function generateStaticParams() {
  return getNotebooks()
    .filter((n) => n.chapters)
    .map((n) => ({ notebook: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const notebook = getNotebook((await params).notebook);
  if (!notebook) return {};
  return { title: `${notebook.title} notes`, description: notebook.description };
}

export default async function NotebookPage({ params }: Props) {
  const notebook = getNotebook((await params).notebook);
  if (!notebook?.chapters) notFound();
  const pages = getNoteSections(notebook.slug);

  return (
    <div className="pt-10 sm:pt-16 pb-8">
      <header className="text-center">
        <p className="smallcaps text-seal">notes · {notebook.subject.toLowerCase()}</p>
        <h1 className="mt-2 font-display text-5xl font-medium leading-tight text-ink">{notebook.title}</h1>
        <p className="mt-3 text-base italic text-faded">{notebook.description}</p>
        {notebook.source && (
          <p className="mt-2 text-base text-faded">
            Primary learning resource: <em>{notebook.source.title}</em> by {notebook.source.authors}.
          </p>
        )}
        <div className="flourish mt-8">
          <Mark className="h-4 w-4" />
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-[46rem] space-y-12">
        {notebook.chapters.map((chapter) => (
          <section key={chapter.number}>
            <SectionTitle>
              chapter {chapter.number} · {chapter.title}
            </SectionTitle>
            <ol className="space-y-3">
              {pages
                .filter((s) => s.chapter === chapter)
                .map((s) =>
                  s.master ? (
                    <li key={s.slug} className="grid grid-cols-[2.75rem_1fr] gap-x-2 border-b border-rule pb-3">
                      <span className="pt-0.5 font-sans text-sm text-seal">{s.number}</span>
                      <span>
                        <Link href={`/notes/${notebook.slug}/${s.slug}`} className="ink-link font-semibold">
                          {s.title}
                        </Link>
                        <span className="text-base italic text-faded"> · the whole chapter, for quick revision</span>
                      </span>
                    </li>
                  ) : (
                    <li key={s.slug} className="grid grid-cols-[2.75rem_1fr] gap-x-2">
                      <span className="pt-0.5 font-sans text-sm text-seal">{s.number}</span>
                      <Link href={`/notes/${notebook.slug}/${s.slug}`} className="ink-link">
                        {s.title}
                      </Link>
                    </li>
                  ),
                )}
            </ol>
          </section>
        ))}
      </div>

      <p className="mt-16 text-center font-sans text-sm">
        <Link href="/notes" className="ink-link text-faded">
          ← all notes
        </Link>
      </p>
    </div>
  );
}
