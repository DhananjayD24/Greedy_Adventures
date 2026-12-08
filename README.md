# Greedy Adventures

## PostgreSQL and Prisma

The app requires Node.js 22 or later. The database uses Supabase PostgreSQL with Prisma 6. Keep these variables in the ignored local `.env` file:

- `DATABASE_URL`: the application connection string.
- `DIRECT_URL`: the direct PostgreSQL connection string used by Prisma migrations.
- `GROQ_API_KEY`: server-side Groq key for the chat endpoint.
- `GROQ_MODEL`: optional Groq model override; defaults to `openai/gpt-oss-20b`.

Do not commit either connection string or expose database credentials in browser code.

After installing dependencies, run:

```bash
npm run db:generate
npm run db:migrate
npm run db:seed
```

`db:migrate` applies the checked-in Prisma migrations, including catalog read policies and restricted booking and callback-request tables. `db:seed` upserts the existing catalog and imports the Firecrawl snapshot in `prisma/data/website-pages.json`. It preserves each page's Markdown, source URL, links and image references, and builds searchable chunks plus normalized destination activities, destination history, package options and inclusions, itineraries, FAQs, and blog articles. The seed can be rerun safely and does not create bookings or availability.

## AI chat and requests

The homepage chat uses the Vercel AI SDK with Groq and server-side Prisma tools in `src/lib/chat-tools.ts`. It searches only relevant official site content, packages, inclusions, photos, and country-scoped reels; conversations are kept in memory only while the widget is open. Add `GROQ_API_KEY` to `.env` before using `/api/chat`.

The assistant can prepare a booking card but does not write a booking from an LLM tool call. The visitor must choose a date, provide contact details, and confirm the request; `/api/bookings` then saves it with `pending` status. There is no live date-availability check, so a saved request is not a confirmed reservation. Callback requests from the human handoff form are saved in `contact_requests`. The team must review pending requests and confirm availability outside this app.

Use `searchKnowledge()` from `src/lib/knowledge.ts` for full-text search across imported site content; it can optionally filter by destination. The server-only Prisma client is in `src/lib/prisma.ts`.

The site snapshot was collected with Firecrawl on December 8, 2026. It includes all 24 HTML pages listed by the site's sitemap at crawl time. It does not include assets that the crawler could not resolve as image or video URLs.

Run the app with `npm run dev`.
