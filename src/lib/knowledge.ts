import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type KnowledgeSearchResult = {
  sourceUrl: string;
  pageTitle: string;
  pageType: string;
  destinationSlug: string | null;
  heading: string | null;
  content: string;
  rank: number;
};

export async function searchKnowledge(
  query: string,
  options: { destinationSlug?: string; limit?: number } = {},
): Promise<KnowledgeSearchResult[]> {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) return [];

  const limit = Math.max(1, Math.min(20, Math.floor(options.limit ?? 6)));
  const destinationFilter = options.destinationSlug
    ? Prisma.sql`AND d.slug = ${options.destinationSlug}`
    : Prisma.empty;

  const exactMatches = await prisma.$queryRaw<KnowledgeSearchResult[]>`
    SELECT
      p.url AS "sourceUrl",
      p.title AS "pageTitle",
      p.page_type AS "pageType",
      d.slug AS "destinationSlug",
      k.heading AS heading,
      k.content AS content,
      ts_rank(
        to_tsvector('english', coalesce(k.heading, '') || ' ' || k.content),
        websearch_to_tsquery('english', ${normalizedQuery})
      ) AS rank
    FROM knowledge_chunks AS k
    JOIN source_pages AS p ON p.id = k.source_page_id
    LEFT JOIN destinations AS d ON d.id = p.destination_id
    WHERE to_tsvector(
      'english',
      coalesce(k.heading, '') || ' ' || k.content
    ) @@ websearch_to_tsquery('english', ${normalizedQuery})
    ${destinationFilter}
    ORDER BY rank DESC, p.url, k.chunk_index
    LIMIT ${limit}
  `;
  if (exactMatches.length) return exactMatches;

  const stopWords = new Set([
    "a",
    "an",
    "and",
    "are",
    "for",
    "from",
    "how",
    "in",
    "is",
    "it",
    "of",
    "on",
    "or",
    "the",
    "to",
    "what",
    "when",
    "where",
    "which",
    "who",
    "with",
  ]);
  const terms = [
    ...new Set(
      (normalizedQuery.match(/[\p{L}\p{N}]+/gu) || []).filter(
        (term) => !stopWords.has(term.toLowerCase()),
      ),
    ),
  ];
  if (!terms.length) return [];

  const fallbackQuery = terms.map((term) => `${term}:*`).join(" | ");
  return prisma.$queryRaw<KnowledgeSearchResult[]>`
    SELECT
      p.url AS "sourceUrl",
      p.title AS "pageTitle",
      p.page_type AS "pageType",
      d.slug AS "destinationSlug",
      k.heading AS heading,
      k.content AS content,
      ts_rank(
        to_tsvector('english', coalesce(k.heading, '') || ' ' || k.content),
        to_tsquery('english', ${fallbackQuery})
      ) AS rank
    FROM knowledge_chunks AS k
    JOIN source_pages AS p ON p.id = k.source_page_id
    LEFT JOIN destinations AS d ON d.id = p.destination_id
    WHERE to_tsvector(
      'english',
      coalesce(k.heading, '') || ' ' || k.content
    ) @@ to_tsquery('english', ${fallbackQuery})
    ${destinationFilter}
    ORDER BY rank DESC, p.url, k.chunk_index
    LIMIT ${limit}
  `;
}
