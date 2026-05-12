/**
 * Returns an array of { text, cls } tokens for rendering code.
 * cls is a Tailwind class string. No dangerouslySetInnerHTML — rendered as spans.
 *
 * Supports: keywords, strings, JSON keys, numbers/booleans, comments, URLs.
 */

const RULES = [
  // Comments  # ...  or  // ...
  { re: /(#[^\n]*|\/\/[^\n]*)/g, cls: "text-nxs-muted italic" },
  // JSON keys  "key":
  { re: /("(?:[^"\\]|\\.)*")\s*(?=:)/g, cls: "text-nxs-pink" },
  // Strings  "..."
  { re: /"(?:[^"\\]|\\.)*"/g, cls: "text-nxs-green" },
  // Keywords: curl, const, await, require, from, import, new, true, false, null
  {
    re: /\b(curl|const|let|var|await|require|from|import|new|return|true|false|null)\b/g,
    cls: "text-nxs-indigo",
  },
  // Numbers
  { re: /\b(\d+(?:\.\d+)?)\b/g, cls: "text-nxs-amber" },
  // Flags: -X -H -d -G
  { re: /(?<=\s)(-[A-Za-z]+)/g, cls: "text-nxs-violet" },
  // HTTP methods as text
  { re: /\b(POST|GET|PUT|PATCH|DELETE)\b/g, cls: "text-nxs-indigo" },
];

/**
 * Tokenize `code` into an array of { text, cls? } segments.
 * Overlapping matches are resolved by first-come-first-served.
 */
export function tokenize(code) {
  // Build a flat list of [start, end, cls] ranges
  const ranges = [];

  for (const { re, cls } of RULES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      ranges.push({ start: m.index, end: m.index + m[0].length, cls });
    }
  }

  // Sort by start, then by length desc (longer wins)
  ranges.sort(
    (a, b) => a.start - b.start || b.end - b.start - (a.end - a.start)
  );

  // Build non-overlapping segments
  const segments = [];
  let cursor = 0;

  for (const r of ranges) {
    if (r.start < cursor) continue; // skip overlap
    if (r.start > cursor) {
      segments.push({ text: code.slice(cursor, r.start), cls: null });
    }
    segments.push({ text: code.slice(r.start, r.end), cls: r.cls });
    cursor = r.end;
  }

  if (cursor < code.length) {
    segments.push({ text: code.slice(cursor), cls: null });
  }

  return segments;
}
