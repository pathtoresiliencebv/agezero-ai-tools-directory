// Lightweight, safe markdown renderer for our blog content.
// Supports: headings (##, ###), paragraphs, lists (-, 1.), bold (**), italic (*),
// inline code (`), links ([text](url)), and our custom /path links.
// It does NOT support HTML, scripts, or images (avoids XSS risk from user content).

import React from "react";

interface InlineToken {
  type: "text" | "bold" | "italic" | "code" | "link";
  value: string;
  href?: string;
}

function tokenizeInline(text: string): InlineToken[] {
  const tokens: InlineToken[] = [];
  let i = 0;
  let buffer = "";

  function flush() {
    if (buffer) {
      tokens.push({ type: "text", value: buffer });
      buffer = "";
    }
  }

  while (i < text.length) {
    // link [text](url) — our internal /-links
    if (text[i] === "[") {
      const close = text.indexOf("]", i);
      const open = close >= 0 ? text.indexOf("(", close) : -1;
      const end = open >= 0 ? text.indexOf(")", open) : -1;
      if (close >= 0 && open === close + 1 && end > open) {
        const label = text.slice(i + 1, close);
        const href = text.slice(open + 1, end);
        flush();
        tokens.push({ type: "link", value: label, href });
        i = end + 1;
        continue;
      }
    }
    // code `...`
    if (text[i] === "`") {
      const end = text.indexOf("`", i + 1);
      if (end > i) {
        flush();
        tokens.push({ type: "code", value: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    // bold **...**
    if (text[i] === "*" && text[i + 1] === "*") {
      const end = text.indexOf("**", i + 2);
      if (end > i) {
        flush();
        tokens.push({ type: "bold", value: text.slice(i + 2, end) });
        i = end + 2;
        continue;
      }
    }
    // italic *...*
    if (text[i] === "*") {
      const end = text.indexOf("*", i + 1);
      if (end > i) {
        flush();
        tokens.push({ type: "italic", value: text.slice(i + 1, end) });
        i = end + 1;
        continue;
      }
    }
    buffer += text[i];
    i++;
  }
  flush();
  return tokens;
}

function renderInline(text: string) {
  return tokenizeInline(text).map((t, i) => {
    if (t.type === "text") return <React.Fragment key={i}>{t.value}</React.Fragment>;
    if (t.type === "bold") return <strong key={i}>{t.value}</strong>;
    if (t.type === "italic") return <em key={i}>{t.value}</em>;
    if (t.type === "code")
      return (
        <code
          key={i}
          className="rounded bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] px-1.5 py-0.5 text-[0.85em] text-[var(--accent)]"
        >
          {t.value}
        </code>
      );
    if (t.type === "link") {
      const href = t.href ?? "#";
      const isExternal = /^https?:\/\//.test(href);
      if (isExternal) {
        return (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noreferrer noopener"
            className="text-[var(--accent)] hover:underline"
          >
            {t.value}
          </a>
        );
      }
      return (
        <a key={i} href={href} className="text-[var(--accent)] hover:underline">
          {t.value}
        </a>
      );
    }
    return null;
  });
}

export function Markdown({ source }: { source: string }) {
  // Normalize: handle fenced code blocks (```), drop them in prose
  const lines = source.split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // skip fenced code blocks (treat as a <pre>)
    if (line.startsWith("```")) {
      const buf: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        buf.push(lines[i]);
        i++;
      }
      i++; // skip closing ```
      blocks.push(
        <pre
          key={key++}
          className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 text-xs overflow-x-auto my-4"
        >
          <code>{buf.join("\n")}</code>
        </pre>,
      );
      continue;
    }

    // headings
    if (line.startsWith("### ")) {
      blocks.push(
        <h3 key={key++} className="text-lg font-semibold tracking-tight mt-6 mb-2">
          {renderInline(line.slice(4))}
        </h3>,
      );
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(
        <h2 key={key++} className="text-2xl font-semibold tracking-tight mt-10 mb-3">
          {renderInline(line.slice(3))}
        </h2>,
      );
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(
        <h1 key={key++} className="text-3xl font-semibold tracking-tight mt-2 mb-4">
          {renderInline(line.slice(2))}
        </h1>,
      );
      i++;
      continue;
    }

    // blank line: paragraph break
    if (line.trim() === "") {
      i++;
      continue;
    }

    // tables (| col | col |)
    if (line.trim().startsWith("|") && line.includes("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const parsed = parseTable(tableLines);
      if (parsed) {
        blocks.push(parsed);
        continue;
      }
    }

    // ordered list "1. text"
    if (/^\d+\.\s/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={key++}
          className="list-decimal pl-6 space-y-1.5 my-4 text-muted marker:text-[var(--accent)]"
        >
          {items.map((it, k) => (
            <li key={k}>{renderInline(it)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    // unordered list "- text"
    if (line.startsWith("- ")) {
      const items: string[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <ul
          key={key++}
          className="list-disc pl-6 space-y-1.5 my-4 text-muted marker:text-[var(--accent)]"
        >
          {items.map((it, k) => (
            <li key={k}>{renderInline(it)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    // paragraph: gather consecutive non-empty lines
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() !== "" && !lines[i].startsWith("#") && !lines[i].startsWith("- ") && !/^\d+\.\s/.test(lines[i]) && !(lines[i].trim().startsWith("|") && lines[i].includes("|"))) {
      para.push(lines[i]);
      i++;
    }
    if (para.length > 0) {
      blocks.push(
        <p
          key={key++}
          className="text-foreground/90 leading-relaxed my-4"
        >
          {renderInline(para.join(" "))}
        </p>,
      );
    }
  }

  return <div className="prose-like">{blocks}</div>;
}

function parseTable(lines: string[]): React.ReactNode | null {
  if (lines.length < 2) return null;
  const split = (l: string) =>
    l
      .trim()
      .replace(/^\|/, "")
      .replace(/\|$/, "")
      .split("|")
      .map((c) => c.trim());

  const header = split(lines[0]);
  // second line should be separator
  const sep = split(lines[1]);
  if (!sep.every((c) => /^:?-+:?$/.test(c))) return null;
  const rows = lines.slice(2).map(split);

  return (
    <div
      key={Math.random()}
      className="my-6 rounded-xl border border-[var(--border)] overflow-hidden"
    >
      <table className="w-full text-sm">
        <thead className="bg-[var(--card)]">
          <tr>
            {header.map((h, i) => (
              <th
                key={i}
                className="text-left font-medium px-3 py-2 border-b border-[var(--border)]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr
              key={i}
              className={
                i % 2 === 1
                  ? "bg-[color-mix(in_oklab,var(--foreground)_3%,transparent)]"
                  : ""
              }
            >
              {r.map((c, j) => (
                <td
                  key={j}
                  className="px-3 py-2 border-b border-[var(--border)] last:border-b-0 text-muted"
                >
                  {renderInline(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
