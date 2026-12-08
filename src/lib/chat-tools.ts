import { tool } from "ai";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import {
  adventureSearchResultSchema,
  mediaSearchResultSchema,
  officialInformationResultSchema,
} from "@/lib/chat-contracts";
import { searchKnowledge } from "@/lib/knowledge";
import { prisma } from "@/lib/prisma";

const querySchema = z.object({
  query: z.string().trim().min(2).max(200),
  destinationSlug: z.string().trim().min(1).max(80).optional(),
});

type DestinationCandidate = {
  id: string;
  slug: string;
  name: string;
  countryName: string;
  countryCode: string;
  description: string | null;
  imageUrl: string;
  imageAlt: string;
  href: string;
};

async function findDestinationSlugs(
  query: string,
  requestedSlug?: string,
): Promise<string[]> {
  const destinations = await prisma.destination.findMany({
    where: { isActive: true },
    select: {
      id: true,
      slug: true,
      name: true,
      countryName: true,
      countryCode: true,
      description: true,
      imageUrl: true,
      imageAlt: true,
      href: true,
    },
  });

  if (requestedSlug) {
    return destinations.some(({ slug }) => slug === requestedSlug)
      ? [requestedSlug]
      : [];
  }

  const normalized = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const explicitMatches = destinations
    .filter((destination) => {
      const terms = [
        destination.name,
        destination.slug.replace(/-/g, " "),
        destination.countryName,
      ].map((value) =>
        value
          .toLowerCase()
          .replace(/[^a-z0-9\s-]/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      );
      return terms.some((term) => term && normalized.includes(term));
    })
    .sort((left, right) => right.name.length - left.name.length);

  if (explicitMatches.length) return [explicitMatches[0].slug];

  const knowledgeMatches = await searchKnowledge(query, { limit: 8 });
  const rankedSlugs = [
    ...new Set(
      knowledgeMatches
        .map((result) => result.destinationSlug)
        .filter((slug): slug is string => Boolean(slug)),
    ),
  ];
  if (rankedSlugs.length) return rankedSlugs.slice(0, 2);

  const destinationMatches = await prisma.$queryRaw<
    Array<{ slug: string; rank: number }>
  >`
    SELECT
      slug,
      ts_rank(
        to_tsvector(
          'english',
          coalesce(name, '') || ' ' ||
          coalesce(country_name, '') || ' ' ||
          coalesce(description, '') || ' ' ||
          coalesce(things_to_do_summary, '')
        ),
        websearch_to_tsquery('english', ${query})
      ) AS rank
    FROM destinations
    WHERE is_active
      AND to_tsvector(
        'english',
        coalesce(name, '') || ' ' ||
        coalesce(country_name, '') || ' ' ||
        coalesce(description, '') || ' ' ||
        coalesce(things_to_do_summary, '')
      ) @@ websearch_to_tsquery('english', ${query})
    ORDER BY rank DESC
    LIMIT 2
  `;
  return destinationMatches.map(({ slug }) => slug);
}

async function getDestinationMedia(
  destination: DestinationCandidate,
  activities: Array<{
    title: string;
    imageUrl: string | null;
    imageAlt: string | null;
  }>,
) {
  const videos = await prisma.mediaAsset.findMany({
    where: {
      assetType: "video",
      countryCode: destination.countryCode,
      isActive: true,
    },
    orderBy: { displayOrder: "asc" },
    take: 1,
    select: {
      assetUrl: true,
      posterUrl: true,
      title: true,
      altText: true,
      caption: true,
    },
  });
  const photos = activities.filter(
    (activity): activity is typeof activity & { imageUrl: string } =>
      Boolean(activity.imageUrl),
  );

  return [
    ...(photos.length
      ? photos.slice(0, 3).map((photo) => ({
          assetType: "image" as const,
          assetUrl: photo.imageUrl,
          posterUrl: null,
          title: photo.title,
          altText: photo.imageAlt,
          caption: null,
          scopeLabel: destination.name,
        }))
      : [
          {
            assetType: "image" as const,
            assetUrl: destination.imageUrl,
            posterUrl: null,
            title: destination.name,
            altText: destination.imageAlt,
            caption: null,
            scopeLabel: destination.name,
          },
        ]),
    ...videos.map((video) => ({
      assetType: "video" as const,
      assetUrl: video.assetUrl,
      posterUrl: video.posterUrl,
      title: video.title,
      altText: video.altText,
      caption: video.caption,
      scopeLabel: destination.countryName,
    })),
  ];
}

async function getAdventureCards(query: string, destinationSlug?: string) {
  const slugs = await findDestinationSlugs(query, destinationSlug);
  if (!slugs.length) return { destinations: [] };

  const destinationRows = await prisma.destination.findMany({
    where: { slug: { in: slugs }, isActive: true },
    select: {
      id: true,
      slug: true,
      name: true,
      countryName: true,
      countryCode: true,
      description: true,
      imageUrl: true,
      imageAlt: true,
      href: true,
      activities: {
        orderBy: { displayOrder: "asc" },
        take: 3,
        select: {
          title: true,
          description: true,
          imageUrl: true,
          imageAlt: true,
        },
      },
      packages: {
        where: { isActive: true },
        orderBy: { displayOrder: "asc" },
        take: 2,
        select: {
          id: true,
          title: true,
          packageType: true,
          description: true,
          durationLabel: true,
          href: true,
          mediaAssets: {
            where: { assetType: "image", isActive: true },
            orderBy: [{ isPrimary: "desc" }, { displayOrder: "asc" }],
            take: 1,
            select: { assetUrl: true },
          },
          options: {
            where: { isActive: true },
            orderBy: { displayOrder: "asc" },
            take: 3,
            select: {
              id: true,
              title: true,
              badge: true,
              priceAmount: true,
              currencyCode: true,
              pricingUnit: true,
              imageUrl: true,
              inclusions: {
                where: { included: true },
                orderBy: { displayOrder: "asc" },
                take: 4,
                select: { label: true },
              },
            },
          },
        },
      },
    },
  });
  const destinations = destinationRows.sort(
    (left, right) => slugs.indexOf(left.slug) - slugs.indexOf(right.slug),
  );

  const cards = await Promise.all(
    destinations.map(async (destination) => {
      const [sourcePage, media] = await Promise.all([
        prisma.sourcePage.findFirst({
          where: { destinationId: destination.id, pageType: "destination" },
          orderBy: { scrapedAt: "desc" },
          select: { url: true },
        }),
        getDestinationMedia(destination, destination.activities),
      ]);

      return {
        slug: destination.slug,
        name: destination.name,
        countryName: destination.countryName,
        description: destination.description,
        imageUrl: destination.imageUrl,
        imageAlt: destination.imageAlt,
        sourceUrl: sourcePage?.url ?? null,
        activities: destination.activities,
        packages: destination.packages.map((packageItem) => ({
          id: packageItem.id,
          title: packageItem.title,
          packageType: packageItem.packageType,
          description: packageItem.description,
          durationLabel: packageItem.durationLabel,
          href: packageItem.href,
          imageUrl:
            packageItem.options.find((option) => option.imageUrl)?.imageUrl ??
            packageItem.mediaAssets[0]?.assetUrl ??
            destination.imageUrl,
          options: packageItem.options.map((option) => ({
            id: option.id,
            title: option.title,
            badge: option.badge,
            priceAmount: option.priceAmount.toString(),
            currencyCode: option.currencyCode,
            pricingUnit: option.pricingUnit,
            imageUrl: option.imageUrl,
            inclusions: option.inclusions.map(({ label }) => label),
          })),
        })),
        media,
      };
    }),
  );

  return { destinations: cards };
}

export const chatTools = {
  search_official_information: tool({
    description:
      "Search official Greedy Adventures website content and FAQs. Use this for factual questions; answer only from returned sources.",
    inputSchema: querySchema,
    execute: async ({ query, destinationSlug }) => {
      const [chunks, faqs] = await Promise.all([
        searchKnowledge(query, { destinationSlug, limit: 4 }),
        searchFaqs(query, destinationSlug),
      ]);

      const sources = [
        ...faqs.map((faq) => ({
          title: faq.pageTitle,
          url: faq.sourceUrl,
          heading: faq.question,
          excerpt: faq.answer,
        })),
        ...chunks.map((chunk) => ({
          title: chunk.pageTitle,
          url: chunk.sourceUrl,
          heading: chunk.heading,
          excerpt: chunk.content.slice(0, 700),
        })),
      ].filter(
        (source, index, all) =>
          all.findIndex(
            (candidate) =>
              candidate.url === source.url &&
              candidate.heading === source.heading &&
              candidate.excerpt === source.excerpt,
          ) === index,
      );

      return officialInformationResultSchema.parse({
        sources: sources.slice(0, 6),
      });
    },
  }),
  find_adventures: tool({
    description:
      "Find a small, relevant set of destination activities, package options, inclusions, and related photos/videos. Use when the visitor is planning a trip, asks about a destination's experiences or packages, or wants skydiving inspiration. For factual questions such as history or safety, use official information instead. Never return the whole catalog.",
    inputSchema: querySchema,
    execute: async ({ query, destinationSlug }) =>
      adventureSearchResultSchema.parse(
        await getAdventureCards(query, destinationSlug),
      ),
  }),
  find_media: tool({
    description:
      "Find a few relevant photos and videos for the visitor's destination or country. The returned videos are labeled at country scope unless a page explicitly associates them with a destination.",
    inputSchema: querySchema,
    execute: async ({ query, destinationSlug }) => {
      const result = await getAdventureCards(query, destinationSlug);
      return mediaSearchResultSchema.parse({
        destinations: result.destinations.map((destination) => ({
          slug: destination.slug,
          name: destination.name,
          countryName: destination.countryName,
          media: destination.media,
        })),
      });
    },
  }),
  prepare_booking: tool({
    description:
      "Prepare a date-picker booking request card only after the visitor explicitly asks to book and a specific package option has been selected. This tool must never create or save a booking.",
    inputSchema: z.object({ packageOptionId: z.string().uuid() }),
    execute: async ({ packageOptionId }) => {
      const option = await prisma.packageOption.findFirst({
        where: {
          id: packageOptionId,
          isActive: true,
          package: { isActive: true },
        },
        include: {
          package: {
            include: {
              destination: { select: { name: true } },
              mediaAssets: {
                where: { assetType: "image", isActive: true },
                orderBy: [{ isPrimary: "desc" }, { displayOrder: "asc" }],
                take: 1,
                select: { assetUrl: true },
              },
            },
          },
          inclusions: {
            where: { included: true },
            orderBy: { displayOrder: "asc" },
            take: 4,
            select: { label: true },
          },
        },
      });

      if (!option) {
        return { error: "That package option is no longer available." };
      }

      return {
        packageOptionId: option.id,
        packageId: option.packageId,
        packageTitle: option.package.title,
        optionTitle: option.title,
        destinationName: option.package.destination.name,
        priceAmount: option.priceAmount.toString(),
        currencyCode: option.currencyCode,
        pricingUnit: option.pricingUnit,
        imageUrl:
          option.imageUrl ?? option.package.mediaAssets[0]?.assetUrl ?? null,
        inclusions: option.inclusions.map(({ label }) => label),
      };
    },
  }),
};

async function searchFaqs(query: string, destinationSlug?: string) {
  const destinationScope = destinationSlug
    ? Prisma.sql`AND (
        destination.slug = ${destinationSlug}
        OR package_destination.slug = ${destinationSlug}
        OR (faq.destination_id IS NULL AND faq.package_id IS NULL)
      )`
    : Prisma.empty;

  return prisma.$queryRaw<
    Array<{
      question: string;
      answer: string;
      sourceUrl: string;
      pageTitle: string;
    }>
  >`
    SELECT
      faq.question,
      faq.answer,
      source_page.url AS "sourceUrl",
      source_page.title AS "pageTitle"
    FROM faqs AS faq
    JOIN source_pages AS source_page
      ON source_page.id = faq.source_page_id
    LEFT JOIN destinations AS destination
      ON destination.id = faq.destination_id
    LEFT JOIN packages AS package
      ON package.id = faq.package_id
    LEFT JOIN destinations AS package_destination
      ON package_destination.id = package.destination_id
    WHERE faq.is_active
      AND to_tsvector(
        'english',
        coalesce(source_page.title, '') || ' ' ||
        coalesce(faq.question, '') || ' ' || faq.answer
      ) @@ websearch_to_tsquery('english', ${query})
      ${destinationScope}
    ORDER BY ts_rank(
      to_tsvector(
        'english',
        coalesce(source_page.title, '') || ' ' ||
        coalesce(faq.question, '') || ' ' || faq.answer
      ),
      websearch_to_tsquery('english', ${query})
    ) DESC
    LIMIT 3
  `;
}
