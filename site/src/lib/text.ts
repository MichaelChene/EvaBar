import { marked } from "marked";
import { localizeHtml, type Locale } from "@/i18n/config";

export function renderMarkdown(markdown: string, locale: Locale): string {
  const html = marked.parse(markdown, { gfm: true, async: false }) as string;
  return localizeHtml(enhanceTables(html), locale);
}

/** Markdown has no row-header syntax, so label the first cell in each row. */
function enhanceTables(html: string): string {
  return html
    .replace(/<thead>([\s\S]*?)<\/thead>/g, (_, head: string) =>
      `<thead>${head.replace(/<th>/g, '<th scope="col">')}</thead>`)
    .replace(/<tbody>([\s\S]*?)<\/tbody>/g, (_, body: string) =>
      `<tbody>${body.replace(/<tr>\s*<td>([\s\S]*?)<\/td>/g, '<tr>\n<th scope="row">$1</th>')}</tbody>`);
}

export function stripHtml(value: string): string {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function fillPlaceholders(template: string, values: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}
