export type SearchEntry = {
  title: string;
  href: string;
  headings: string[];
  text: string;
};

export type SearchResult = { title: string; href: string; snippet: string };

const SNIPPET_RADIUS = 60;

// Every word must appear on the page. Title matches rank above headings, and
// headings above body text.
export function searchDocs(
  entries: SearchEntry[],
  query: string,
  limit = 20
): SearchResult[] {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  const phrase = terms.join(" ");

  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const headings = entry.headings.join(" ").toLowerCase();
      const text = entry.text.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 10;
        else if (headings.includes(term)) score += 4;
        else if (text.includes(term)) score += 1;
        else return null;
      }
      if (title.includes(phrase)) score += 10;
      else if (headings.includes(phrase)) score += 4;
      else if (text.includes(phrase)) score += 2;

      const phraseAt = text.indexOf(phrase);
      const at = phraseAt >= 0 ? phraseAt : text.indexOf(terms[0]);
      const start = Math.max(0, at - SNIPPET_RADIUS);
      const end = Math.max(0, at) + phrase.length + SNIPPET_RADIUS;
      const snippet =
        (start > 0 ? "…" : "") +
        entry.text.slice(start, end) +
        (end < entry.text.length ? "…" : "");
      return { title: entry.title, href: entry.href, snippet, score };
    })
    .filter((it): it is SearchResult & { score: number } => it !== null)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ title, href, snippet }) => ({ title, href, snippet }));
}
