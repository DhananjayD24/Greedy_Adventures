# Greedy Adventures

## PostgreSQL and Prisma

The database uses Supabase PostgreSQL with Prisma 6. Keep these variables in the ignored local `.env` file:

- `DATABASE_URL`: the application connection string.
- `DIRECT_URL`: the direct PostgreSQL connection string used by Prisma migrations.

Do not commit either connection string or expose database credentials in browser code.

After installing dependencies, run:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

`db:migrate` applies the checked-in Prisma migrations, including catalog read policies and the restricted bookings table. `db:seed` upserts the existing catalog and imports the Firecrawl snapshot in `prisma/data/website-pages.json`. It preserves each page's Markdown, source URL, links and image references, and builds searchable chunks plus normalized destination activities, destination history, package options and inclusions, itineraries, FAQs, and blog articles. The seed can be rerun safely and does not create bookings or availability.

Use `searchKnowledge()` from `src/lib/knowledge.ts` for full-text search across the imported site content; it can optionally filter by destination. The server-only Prisma client is in `src/lib/prisma.ts`. The homepage still renders from `src/lib/data.ts`; database reads will be wired into app features in a later step.

The site snapshot was collected with Firecrawl on December 8, 2026. It includes all 24 HTML pages listed by the site's sitemap at crawl time. It does not include assets that the crawler could not resolve as image or video URLs.

Run the app with `npm run dev`.
