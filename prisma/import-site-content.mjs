import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { PrismaClient } from "@prisma/client";

const packageSlugsByPath = {
  "a-license-course-pattaya": "a-license-course-pattaya",
  "aff-course-pattaya": "aff-course-pattaya",
  "sea-view-tandem-skydive-pattaya": "sea-view-tandem-skydive-pattaya",
  "palm-tandem-skydive-dubai": "palm-tandem-skydive",
  "mount-abu-tandem-skydiving": "tandem-skydive-mount-abu",
  "tandem-skydive-pokhara-nepal": "tandem-skydive-pokhara-nepal",
};

const textFile = new URL("./data/website-pages.json", import.meta.url);

function h2Sections(markdown) {
  const lines = markdown.split(/\r?\n/);
  const sections = [];

  for (let index = 0; index < lines.length; index += 1) {
    const heading = lines[index].match(/^##\s+(.+?)\s*$/);
    if (!heading) continue;

    let end = index + 1;
    while (end < lines.length && !/^##\s+/.test(lines[end])) end += 1;
    sections.push({
      title: heading[1].trim(),
      content: lines.slice(index + 1, end).join("\n").trim(),
    });
    index = end - 1;
  }

  return sections;
}

function sectionStartingWith(sections, prefix) {
  return sections.find((section) =>
    section.title.toLowerCase().startsWith(prefix.toLowerCase()),
  );
}

function h3Blocks(content) {
  const headings = [...content.matchAll(/^###\s+(.+?)\s*$/gm)];
  return headings.map((match, index) => {
    const next = headings[index + 1];
    const previous = headings[index - 1];
    const contentStart = match.index + match[0].length;
    const contentEnd = next ? next.index : content.length;
    const previousEnd = previous
      ? previous.index + previous[0].length
      : 0;

    return {
      title: match[1].trim(),
      body: content.slice(contentStart, contentEnd).trim(),
      before: content.slice(previousEnd, match.index),
    };
  });
}

function lastMarkdownImage(content) {
  const images = [
    ...content.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g),
  ];
  const last = images.at(-1);
  return last ? { altText: last[1].trim() || null, url: last[2] } : null;
}

function plainText(markdown) {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/^\s*\d+\.\s*/gm, "")
    .replace(/^\s*#{1,6}\s*/gm, "")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function getH1(markdown, fallback) {
  return markdown.match(/^#\s+(.+?)\s*$/m)?.[1]?.trim() || fallback;
}

function classifyPage(page) {
  const pathname = new URL(page.url).pathname;
  if (pathname === "/") return "homepage";
  if (pathname === "/blog") return "blog_index";
  if (pathname.startsWith("/blog/")) return "blog";
  if (pathname === "/privacy" || pathname === "/terms" || pathname === "/cancellations") {
    return "policy";
  }
  if (pathname.startsWith("/destinations/")) {
    const pathParts = pathname.split("/").filter(Boolean);
    return pathParts.length === 2 ? "destination" : "package";
  }
  return "other";
}

function destinationSlugFor(page) {
  if (classifyPage(page) !== "destination" && classifyPage(page) !== "package") {
    return null;
  }
  return new URL(page.url).pathname.split("/").filter(Boolean)[1] || null;
}

function packageSlugFor(page) {
  if (classifyPage(page) !== "package") return null;
  const lastPart = new URL(page.url).pathname.split("/").filter(Boolean).at(-1);
  return packageSlugsByPath[lastPart] || null;
}

function parsePrice(line) {
  const match = line.match(
    /(AED|US\$|USD|THB|INR|฿|₹|\$)\s*([\d,]+(?:\.\d{1,2})?)/i,
  );
  if (!match) return null;

  const currency = match[1].toUpperCase();
  const currencyCode =
    currency === "฿" ? "THB" : currency === "₹" ? "INR" : currency === "$" || currency === "US$" ? "USD" : currency;
  return {
    amount: Number(match[2].replace(/,/g, "")),
    currencyCode,
  };
}

function packageOptionsFor(section) {
  return h3Blocks(section?.content || "")
    .map((block, index) => {
      const badge = /most booked/i.test(block.title) ? "Most booked" : null;
      const title = block.title.replace(/most booked/gi, "").trim();
      const priceLine = block.body
        .split(/\r?\n/)
        .find((line) => /^\s*\*\*/.test(line));
      const price = priceLine ? parsePrice(priceLine) : null;
      if (!price) return null;

      const description = block.body
        .split(/\r?\n\s*\r?\n/)
        .map((paragraph) => paragraph.trim())
        .find(
          (paragraph) =>
            paragraph &&
            !paragraph.startsWith("!") &&
            !paragraph.startsWith("- ") &&
            !paragraph.startsWith("**") &&
            !/^select$/i.test(paragraph),
        );
      const image = lastMarkdownImage(block.before);
      const inclusions = block.body
        .split(/\r?\n/)
        .map((line) => line.match(/^\s*-\s+(.+?)\s*$/)?.[1])
        .filter(Boolean)
        .map((label) => ({
          label: label.replace(/^not included:\s*/i, "").trim(),
          included: !/^not included:/i.test(label),
        }));

      return {
        title,
        badge,
        description: description ? plainText(description) : null,
        priceAmount: price.amount,
        currencyCode: price.currencyCode,
        imageUrl: image?.url || null,
        displayOrder: index + 1,
        inclusions,
      };
    })
    .filter(Boolean);
}

function parseInclusions(section) {
  return (section?.content || "")
    .split(/\r?\n/)
    .map((line) => line.match(/^\s*-\s+(.+?)\s*$/)?.[1])
    .filter(Boolean)
    .map((label, index) => ({
      label: label.replace(/^not included:\s*/i, "").trim(),
      included: !/^not included:/i.test(label),
      displayOrder: index + 1,
    }));
}

function parseFaqPairs(content) {
  const items = [];
  let question = null;
  let answer = [];

  const flush = () => {
    const cleanedAnswer = plainText(answer.join(" "));
    if (question && cleanedAnswer) {
      items.push({ question: plainText(question), answer: cleanedAnswer });
    }
    question = null;
    answer = [];
  };

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    if (/^(from\s+\*\*|choose a package)/i.test(line)) {
      flush();
      break;
    }

    if (/\?\s*$/.test(line)) {
      if (question) flush();
      question = line;
    } else if (question) {
      answer.push(line);
    }
  }
  flush();
  return items;
}

function parseActivities(section) {
  return h3Blocks(section?.content || "").map((block, index) => {
    const image = lastMarkdownImage(block.before);
    const description = plainText(block.body);
    return {
      title: block.title,
      description: description || null,
      imageUrl: image?.url || null,
      imageAlt: image?.altText || null,
      category: "adventure",
      displayOrder: index + 1,
    };
  });
}

function parseMemories(section) {
  if (!section) return [];
  const lines = section.content.split(/\r?\n/);
  const entries = [];
  let current = null;

  const flush = () => {
    if (!current?.title) return;
    entries.push({
      eventDateLabel: current.eventDateLabel || null,
      title: current.title,
      description: current.description.join(" ").trim() || null,
      imageUrl: current.imageUrl || null,
      imageAlt: current.imageAlt || null,
      displayOrder: entries.length + 1,
    });
  };

  for (const line of lines) {
    const start = line.match(/^\s*\d+\.\s+!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/);
    if (start) {
      flush();
      current = {
        imageAlt: start[1].trim() || null,
        imageUrl: start[2],
        eventDateLabel: null,
        title: null,
        description: [],
      };
      continue;
    }
    if (!current) continue;

    const title = line.match(/^\s*###\s+(.+?)\s*$/);
    if (title) {
      current.title = title[1].trim();
      continue;
    }
    if (/^\s*(?:\d{3,4}s?|\d{3,4}[–-]\d{2,4})\s*$/.test(line)) {
      current.eventDateLabel = line.trim();
      continue;
    }
    if (!line.trim() || /^\s*!\[/.test(line)) continue;
    current.description.push(plainText(line));
  }
  flush();
  return entries;
}

function parseItinerary(sections) {
  const section =
    sectionStartingWith(sections, "Itinerary") ||
    sectionStartingWith(sections, "Course outline");
  return h3Blocks(section?.content || "")
    .map((block, index) => {
      const image = lastMarkdownImage(block.before);
      const description = plainText(block.body);
      return {
        stepNumber: index + 1,
        title: block.title,
        description,
        imageUrl: image?.url || null,
        imageAlt: image?.altText || null,
      };
    })
    .filter((step) => step.description);
}

function buildKnowledgeChunks(markdown, pageType) {
  const chunks = [];
  let heading = null;
  let sectionLines = [];

  const flush = () => {
    const text = sectionLines.join("\n").trim();
    if (!text) return;
    const paragraphs = text.split(/\n\s*\n/);
    let content = "";
    const sectionHeading = heading;
    const append = (paragraph) => {
      if (content && content.length + paragraph.length + 2 > 1800) {
        chunks.push({ heading: sectionHeading, content });
        content = "";
      }
      content = content ? `${content}\n\n${paragraph}` : paragraph;
    };

    for (const paragraph of paragraphs) {
      if (paragraph.length <= 1800) {
        append(paragraph);
        continue;
      }
      for (let start = 0; start < paragraph.length; start += 1600) {
        append(paragraph.slice(start, start + 1600));
      }
    }
    if (content) chunks.push({ heading: sectionHeading, content });
    sectionLines = [];
  };

  for (const line of markdown.split(/\r?\n/)) {
    const newHeading = line.match(/^#{1,6}\s+(.+?)\s*$/);
    if (newHeading) {
      flush();
      heading = newHeading[1].trim();
      continue;
    }
    sectionLines.push(line);
  }
  flush();

  return chunks.map(({ heading: chunkHeading, content }, chunkIndex) => {
    const headingText = chunkHeading || "";
    const combined = `${headingText} ${content}`.toLowerCase();
    let sectionType = pageType;
    if (/thing[s]? to do|adventures in/.test(combined)) sectionType = "activity";
    else if (/story of|history/.test(combined)) sectionType = "destination_memory";
    else if (/faq|frequently asked/.test(combined)) sectionType = "faq";
    else if (/package|what.s included/.test(combined)) sectionType = "package";
    else if (/itinerary|course outline/.test(combined)) sectionType = "itinerary";
    return {
      chunkIndex,
      heading: chunkHeading || null,
      sectionType,
      content,
    };
  });
}

function markdownImages(markdown) {
  const images = new Map();
  for (const match of markdown.matchAll(/!\[([^\]]*)\]\((https?:\/\/[^)]+)\)/g)) {
    images.set(match[2], match[1].trim() || null);
  }
  return images;
}

function isVideoUrl(value) {
  try {
    return /\.(?:mp4|webm|mov|m3u8)$/i.test(new URL(value).pathname);
  } catch {
    return false;
  }
}

export async function importSiteContent(prisma) {
  const dataset = JSON.parse(await readFile(textFile, "utf8"));
  const destinationIds = new Map(
    (await prisma.destination.findMany({ select: { id: true, slug: true } })).map(
      (destination) => [destination.slug, destination.id],
    ),
  );
  const packageIds = new Map(
    (await prisma.package.findMany({ select: { id: true, slug: true } })).map(
      (pkg) => [pkg.slug, pkg.id],
    ),
  );
  const preparedPages = dataset.pages.map((page) => {
    const pageType = classifyPage(page);
    const destinationSlug = destinationSlugFor(page);
    const packageSlug = packageSlugFor(page);
    const destinationId = destinationIds.get(destinationSlug) || null;
    const packageId = packageIds.get(packageSlug) || null;
    if (pageType === "destination" && !destinationId) {
      throw new Error(`Unknown destination page: ${page.url}`);
    }
    if (pageType === "package" && (!destinationId || !packageId)) {
      throw new Error(`Package page is not mapped to catalog data: ${page.url}`);
    }
    const title = getH1(page.markdown, page.title || page.url);
    const contentHash = createHash("sha256").update(page.markdown).digest("hex");
    const sections = h2Sections(page.markdown);
    const activitiesSection = sectionStartingWith(sections, "Adventures in");
    const storySection = sectionStartingWith(sections, "The story of");
    const adventureSummary = activitiesSection?.content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line && !line.startsWith("#") && !line.startsWith("!")) || null;

    const sourcePageData = {
        pageType,
        title,
        description: page.description || null,
        markdown: page.markdown,
        contentHash,
        crawlId: dataset.crawlId,
        metadata: { crawledAt: dataset.crawledAt, source: "Firecrawl" },
        links: page.links,
        imageUrls: page.imageUrls,
        destinationId,
        packageId,
    };
    const optionRows = packageOptionsFor(
      sectionStartingWith(sections, "Packages"),
    ).map((option) => ({ ...option, packageId }));
    return {
      page,
      pageType,
      destinationId,
      packageId,
      title,
      contentHash,
      sections,
      activitiesSection,
      storySection,
      adventureSummary,
      sourcePageData,
      optionRows,
      faqItems: parseFaqPairs(
        sectionStartingWith(sections, "FAQs")?.content || "",
      ),
      itinerary: parseItinerary(sections),
    };
  });

  const destinationUpdates = preparedPages
    .filter((entry) => entry.pageType === "destination")
    .map((entry) =>
      prisma.destination.update({
        where: { id: entry.destinationId },
        data: {
          description: entry.page.description || null,
          thingsToDoSummary: entry.adventureSummary,
        },
      }),
    );
  await Promise.all(destinationUpdates);

  const packageUpdateById = new Map();
  for (const entry of preparedPages.filter(
    (item) => item.pageType === "package",
  )) {
    const options = entry.optionRows;
    const lowest = [...options].sort(
      (a, b) => a.priceAmount - b.priceAmount,
    )[0];
    packageUpdateById.set(entry.packageId, {
      title: entry.title,
      description: entry.page.description || null,
      ...(lowest
        ? {
            priceAmount: lowest.priceAmount,
            currencyCode: lowest.currencyCode,
          }
        : {}),
    });
  }
  await Promise.all(
    [...packageUpdateById].map(([id, data]) =>
      prisma.package.update({ where: { id }, data }),
    ),
  );

  const urls = preparedPages.map((entry) => entry.page.url);
  const existingPages = await prisma.sourcePage.findMany({
    where: { url: { in: urls } },
    select: { id: true, url: true, contentHash: true },
  });
  const existingByUrl = new Map(
    existingPages.map((sourcePage) => [sourcePage.url, sourcePage]),
  );
  const newPages = preparedPages.filter(
    (entry) => !existingByUrl.has(entry.page.url),
  );
  if (newPages.length) {
    await prisma.sourcePage.createMany({
      data: newPages.map((entry) => ({
        url: entry.page.url,
        ...entry.sourcePageData,
      })),
    });
  }

  const changedPages = preparedPages.filter((entry) => {
    const existing = existingByUrl.get(entry.page.url);
    return existing && existing.contentHash !== entry.contentHash;
  });
  await Promise.all(
    changedPages.map((entry) =>
      prisma.sourcePage.update({
        where: { url: entry.page.url },
        data: entry.sourcePageData,
      }),
    ),
  );

  const sourcePages = await prisma.sourcePage.findMany({
    where: { url: { in: urls } },
    select: { id: true, url: true },
  });
  const sourcePageIdsByUrl = new Map(
    sourcePages.map((sourcePage) => [sourcePage.url, sourcePage.id]),
  );
  if (sourcePages.length !== preparedPages.length) {
    throw new Error("Not all scraped pages were persisted to source_pages.");
  }
  const sourcePageIds = sourcePages.map((sourcePage) => sourcePage.id);

  await prisma.faq.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.packageInclusion.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.packageOption.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.destinationActivity.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.destinationMemory.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.packageItineraryStep.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.pageMediaAsset.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.knowledgeChunk.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });
  await prisma.blogArticle.deleteMany({
    where: { sourcePageId: { in: sourcePageIds } },
  });

  const chunks = [];
  const media = [];
  const activities = [];
  const memories = [];
  const options = [];
  const inclusions = [];
  const itinerary = [];
  const importedFaqs = [];
  const articles = [];

  for (const entry of preparedPages) {
    const sourcePageId = sourcePageIdsByUrl.get(entry.page.url);
    const { page, pageType, destinationId, packageId, title } = entry;
    for (const chunk of buildKnowledgeChunks(page.markdown, pageType)) {
      chunks.push({
        ...chunk,
        heading: chunk.heading ? `${title} — ${chunk.heading}` : title,
        sourcePageId,
      });
    }

    const markdownAlt = markdownImages(page.markdown);
    const mediaUrls = new Set([
      ...(page.imageUrls || []),
      ...(page.links || []).filter(isVideoUrl),
    ]);
    [...mediaUrls].forEach((assetUrl, index) => {
      media.push({
        sourcePageId,
        assetType: isVideoUrl(assetUrl) ? "video" : "image",
        assetUrl,
        altText: markdownAlt.get(assetUrl) || null,
        displayOrder: index + 1,
      });
    });

    if (pageType === "destination" && destinationId) {
      for (const activity of parseActivities(entry.activitiesSection)) {
        activities.push({
          ...activity,
          destinationId,
          sourcePageId,
        });
      }
      for (const memory of parseMemories(entry.storySection)) {
        memories.push({
          ...memory,
          destinationId,
          sourcePageId,
        });
      }
    }

    if (pageType === "package" && packageId) {
      const optionRows = entry.optionRows.map(
        ({ title, badge, description, priceAmount, currencyCode, imageUrl, displayOrder }) => ({
          packageId,
          sourcePageId,
          title,
          badge,
          description,
          priceAmount,
          currencyCode,
          imageUrl,
          displayOrder,
        }),
      );
      options.push(...optionRows);
      const generalInclusions = parseInclusions(
        sectionStartingWith(entry.sections, "What's included"),
      );
      for (const inclusion of generalInclusions) {
        inclusions.push({
          ...inclusion,
          packageId,
          sourcePageId,
          packageOptionId: null,
        });
      }
      for (const option of entry.optionRows) {
        option.inclusions.forEach((inclusion, index) => {
          inclusions.push({
            label: inclusion.label,
            included: inclusion.included,
            displayOrder: index + 1,
            packageId,
            sourcePageId,
            packageOptionTitle: option.title,
          });
        });
      }
      itinerary.push(
        ...entry.itinerary.map((step) => ({
          ...step,
          packageId,
          sourcePageId,
        })),
      );
    }

    entry.faqItems.forEach((faq, index) => {
      importedFaqs.push({
        ...faq,
        destinationId,
        packageId,
        sourcePageId,
        displayOrder: index + 1,
      });
    });

    if (pageType === "blog") {
      const slug = new URL(page.url).pathname.split("/").filter(Boolean).at(-1);
      articles.push({
        sourcePageId,
        slug,
        title,
        excerpt: page.description || null,
        body: page.markdown,
        coverImageUrl: page.imageUrls?.[0] || null,
      });
    }
  }

  if (options.length) {
    await prisma.packageOption.createMany({ data: options });
  }
  const optionRows = await prisma.packageOption.findMany({
    where: { sourcePageId: { in: sourcePageIds } },
    select: { id: true, packageId: true, title: true },
  });
  const optionIds = new Map(
    optionRows.map((option) => [
      `${option.packageId}:${option.title}`,
      option.id,
    ]),
  );
  const resolvedInclusions = inclusions.map(
    ({ packageOptionTitle, ...inclusion }) => {
      const packageOptionId = packageOptionTitle
        ? optionIds.get(`${inclusion.packageId}:${packageOptionTitle}`)
        : null;
      if (packageOptionTitle && !packageOptionId) {
        throw new Error(
          `Missing package option "${packageOptionTitle}" for inclusion.`,
        );
      }
      return { ...inclusion, packageOptionId };
    },
  );

  const createRows = async (delegate, rows) => {
    if (rows.length) await delegate.createMany({ data: rows, skipDuplicates: true });
  };
  await createRows(prisma.knowledgeChunk, chunks);
  await createRows(prisma.pageMediaAsset, media);
  await createRows(prisma.destinationActivity, activities);
  await createRows(prisma.destinationMemory, memories);
  await createRows(prisma.packageInclusion, resolvedInclusions);
  await createRows(prisma.packageItineraryStep, itinerary);
  await createRows(prisma.faq, importedFaqs);
  await createRows(prisma.blogArticle, articles);

  return {
    pages: preparedPages.length,
    chunks: chunks.length,
    media: media.length,
    activities: activities.length,
    memories: memories.length,
    packageOptions: options.length,
    inclusions: resolvedInclusions.length,
    itinerarySteps: itinerary.length,
    faqs: importedFaqs.length,
    articles: articles.length,
  };
}

const invokedPath = process.argv[1]
  ? pathToFileURL(resolve(process.argv[1])).href
  : null;
if (invokedPath === import.meta.url) {
  const prisma = new PrismaClient();
  importSiteContent(prisma)
    .then((counts) => console.log("Imported website content:", counts))
    .catch((error) => {
      console.error("Website content import failed:", error);
      process.exitCode = 1;
    })
    .finally(async () => prisma.$disconnect());
}
