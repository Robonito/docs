import path from "path";
import { promises as fs } from "fs";
import { page_routes } from "./routes-config";
import type { SearchEntry } from "./search";

function toPlainText(mdx: string) {
  return mdx
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/<\/?[A-Za-z][^>]*>/g, " ")
    .replace(/[`*|#>]/g, " ")
    .replace(/-{3,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export async function getSearchIndex(): Promise<SearchEntry[]> {
  const entries = await Promise.all(
    page_routes.map(async ({ title, href }) => {
      try {
        const mdx = await fs.readFile(
          path.join(process.cwd(), "contents/docs", href, "index.mdx"),
          "utf-8"
        );
        const headings = Array.from(mdx.matchAll(/^#{2,4}\s+(.+)$/gm)).map(
          (it) => toPlainText(it[1])
        );
        return { title, href, headings, text: toPlainText(mdx) };
      } catch {
        return null;
      }
    })
  );
  return entries.filter((it): it is SearchEntry => it !== null);
}
