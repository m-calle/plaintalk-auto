// Retrieval over the shop knowledge base: BM25 scoring plus an exact phrase boost for
// technician shorthand. Returns the menu items most relevant to the technician's notes.

import { SERVICES, type Service } from "./kb/services";
import { SHORTHAND } from "./kb/shorthand";

function normalize(text: string): string {
  return text.toLowerCase().replace(/[–—]/g, " ").replace(/\s+/g, " ");
}

function tokenize(text: string): string[] {
  return normalize(text)
    .split(/[^a-z0-9/%.]+/)
    .map((t) => t.replace(/^[./]+|[./]+$/g, ""))
    .filter((t) => t.length > 1 || /\d/.test(t));
}

export function expandShorthand(notes: string): string {
  const extra: string[] = [];
  for (const tok of tokenize(notes)) {
    const exp = SHORTHAND[tok];
    if (exp) extra.push(exp);
  }
  return `${notes} ${extra.join(" ")}`;
}

interface Doc {
  service: Service;
  tokens: string[];
  tf: Map<string, number>;
}

const DOCS: Doc[] = SERVICES.map((s) => {
  // Aliases are weighted twice: they are the vocabulary technicians actually use.
  const text = [s.name, s.category, s.aliases.join(" "), s.aliases.join(" "), s.what].join(" ");
  const tokens = tokenize(text);
  const tf = new Map<string, number>();
  for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { service: s, tokens, tf };
});

const AVG_LEN = DOCS.reduce((a, d) => a + d.tokens.length, 0) / DOCS.length;
const DF = new Map<string, number>();
for (const d of DOCS) for (const t of new Set(d.tokens)) DF.set(t, (DF.get(t) ?? 0) + 1);

function idf(term: string): number {
  const df = DF.get(term) ?? 0;
  return Math.log(1 + (DOCS.length - df + 0.5) / (df + 0.5));
}

export interface Retrieved {
  service: Service;
  score: number;
}

export function retrieve(notes: string, k = 14): Retrieved[] {
  const query = expandShorthand(notes);
  const qTokens = tokenize(query);
  const qNorm = ` ${normalize(query).replace(/[^a-z0-9/%. ]+/g, " ")} `;
  const k1 = 1.4;
  const b = 0.7;

  const scored = DOCS.map((d) => {
    let score = 0;
    for (const term of new Set(qTokens)) {
      const f = d.tf.get(term);
      if (!f) continue;
      score += idf(term) * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.tokens.length) / AVG_LEN)));
    }
    // Phrase boost: multi word aliases that appear verbatim in the notes are strong evidence.
    for (const alias of d.service.aliases) {
      if (alias.includes(" ") && qNorm.includes(` ${alias} `)) score += 4;
    }
    return { service: d.service, score };
  });

  return scored
    .filter((r) => r.score > 0.5)
    .sort((a, b2) => b2.score - a.score)
    .slice(0, k);
}
