# Portfolio site

Next.js site for austinhinson.tech. Content lives in `content/`; pages read it
through `lib/grimoire.ts`.

# Notes section

Austin sends notes section by section (currently Linear Algebra, from Otto
Bretscher's *Linear Algebra with Applications*). Add each one without being
asked to repeat these rules, and never write chapters or sections he hasn't
sent.

## Where things go

- Math notes are rendered on the site: `content/notes/<notebook>/<chapter>-<section>.md`
  (e.g. `1-2.md`), registered in `content/notebooks.ts`. Start the file at the
  first `##` heading; the page supplies the section title, notebook name, and
  description, so drop a leading `# 1.x ...` line and the italic
  "Reading notes on..." line.
- Computer science notes may instead be a Google Doc: a notebook with `href`
  and no `chapters`.
- Markdown supports KaTeX (`$...$`, `$$...$$`), GFM tables, and raw
  `<details>` blocks. Keep a blank line after `<summary>...</summary>` and
  before `</details>` so the markdown inside renders.
- Illustrations: SVGs live in `public/images/notes/<notebook>/chapter-NN/`
  (e.g. `la-01-02-row-operations.svg`) and are embedded with a markdown image
  whose alt text describes what the drawing shows. The editable Excalidraw
  sources live in `design/excalidraw/notes/<notebook>/chapter-NN/` with the
  same base name. Before embedding a drawing, read the SVG and check that its
  numbers, labels, and geometry match the surrounding text; if it uses a
  different example, introduce it as one, or fix the drawing (and its
  `.excalidraw` source) to match. Never invent image files or paths.
- Where a drawing is wanted but doesn't exist yet, leave
  `<!-- EXCALIDRAW: what it shows -->`. It shows as a placeholder in
  `npm run dev` and is omitted in production. Replace it when the SVG arrives.
- Never put implementation instructions, prompts, or notes to Claude in a
  content file. Anything in `content/notes/` may be published.

## Editorial rules (apply to all public-facing text)

1. **Austin's voice.** Keep his first person, analogies, humor, discoveries,
   and personal stories (e.g. the abacus story in 1.2) as written. The notes
   should read like learning alongside him, not like a textbook summary or an
   AI-written article. Conversational, but technically rigorous.
2. **No em dashes (U+2014), ever.** Not in headings, prose, reflections,
   exercises, solutions, captions, summaries, or displayed metadata. Use a
   comma, period, colon, semicolon, or parentheses instead. Before finishing
   any content change, run `grep -rn "—" content/notes content/notebooks.ts`
   and fix every hit. Math notation (minus signs etc.) is not affected.
3. **Rigor without fabrication.** Completing derivations, adding steps,
   illustrative examples, geometric interpretations, explaining why things
   work, and correcting math errors are all welcome. Never invent personal
   experiences or misconceptions he didn't describe. Check every computation.
4. **Exercises are Austin's practice problems, not a textbook solution
   manual.** The concepts matter more than reproducing specific book
   exercises.
   - Use the problems and solutions he provides. Original practice problems
     are welcome.
   - Do not search for or verify exercises against Bretscher's textbook, and
     never attribute an exercise to a numbered textbook exercise.
   - Give each one a descriptive title (no "Exercise 9").
   - Present the complete problem and a complete, correct worked solution;
     check every computation. Add a reflection only when he described a real
     mistake or insight. Don't force it.
   - Put them under `## Exercises` (or `## Exercises and reflections`), each
     in its own initially collapsed accordion:

   ```md
   <details>
   <summary>Parameter-dependent systems</summary>

   ### Problem

   The problem, with its equations and conditions.

   ### Solution

   The full solution. Use `####` for sub-parts (cases, systems, takeaways).

   ### Reflection

   Optional.

   </details>
   ```

5. **No study-record language.** Never publish commentary about recovered
   notes, missing questions, unavailable intermediate steps, or AI
   conversations ("recorded solution", "the student's answer was", "based on
   previous conversations"). This is a knowledge library, not a log of AI
   sessions.
6. **Visuals** where they build intuition: geometry, vectors, matrix
   structure, transformations, solution sets.
7. **Presentation.** Keep the existing look (grimoire styling, `writeup-body`
   typography) and the existing math notation (`\vec`, `\left[\begin{array}{cc|c}`
   for augmented matrices, `R_i\leftarrow ...` for row operations). Don't
   redesign. Check that math renders, accordions work, and
   pages read well on mobile and desktop (`npm run build` must pass).
