import type { Element, ElementContent, Root } from "hast";
import React from "react";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import { visit } from "unist-util-visit";
import { slugify } from "@/lib/grimoire";

function textOf(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

// h2s get ids so the contents list can link to them. An image on its own
// line becomes a figure, with its markdown title as the caption.
const components: Components = {
  h2: ({ children }) => <h2 id={slugify(textOf(children))}>{children}</h2>,
  p: ({ node, children }) => {
    const only = node?.children.length === 1 ? node.children[0] : undefined;
    if (only?.type === "element" && only.tagName === "img") return <>{children}</>;
    return <p>{children}</p>;
  },
  // Wide tables scroll sideways inside their own box instead of widening the page.
  table: ({ children }) => (
    <div className="table-scroll">
      <table>{children}</table>
    </div>
  ),
  img: ({ src, alt, title }) => (
    <figure>
      <a href={typeof src === "string" ? src : undefined} target="_blank" rel="noopener noreferrer">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={typeof src === "string" ? src : undefined} alt={alt ?? ""} loading="lazy" />
      </a>
      {title && <figcaption>{title}</figcaption>}
    </figure>
  ),
};

// `<!-- EXCALIDRAW: what the drawing shows -->` marks where an illustration
// will go. Until the drawing exists, it shows as a captioned placeholder
// while developing and is left out of the production site. Any other HTML
// comment is dropped.
const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

function rehypeIllustrationPlaceholders() {
  return (tree: Root) => {
    visit(tree, "comment", (node, index, parent) => {
      if (!parent || typeof index !== "number") return;
      const match = node.value.trim().match(/^EXCALIDRAW:\s*([\s\S]*)$/);
      if (!match || !SHOW_PLACEHOLDERS) {
        parent.children.splice(index, 1);
        return index;
      }
      const caption: Element = {
        type: "element",
        tagName: "figcaption",
        properties: {},
        children: [
          { type: "element", tagName: "span", properties: { className: ["smallcaps"] }, children: [{ type: "text", value: "illustration to come" }] },
          { type: "text", value: `\n${match[1].trim()}` },
        ],
      };
      const figure: ElementContent = {
        type: "element",
        tagName: "figure",
        properties: { className: ["illustration-placeholder"] },
        children: [caption],
      };
      parent.children[index] = figure;
    });
  };
}

// Markdown as it appears in writeups and notes. `math` turns on $…$ and $$…$$
// (KaTeX), raw <details> blocks, and illustration placeholders; pages that
// use it also import katex/dist/katex.min.css.
export default function Prose({ children, math = false }: { children: string; math?: boolean }) {
  return (
    <ReactMarkdown
      remarkPlugins={math ? [remarkGfm, remarkMath] : [remarkGfm]}
      rehypePlugins={
        math
          ? [rehypeRaw, rehypeIllustrationPlaceholders, rehypeKatex, rehypeHighlight]
          : [rehypeHighlight]
      }
      components={components}
    >
      {children}
    </ReactMarkdown>
  );
}
