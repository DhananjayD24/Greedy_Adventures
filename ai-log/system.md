# AI Guidance and Tooling

This documents the project guidance and tools that were present or used during the recorded work. It does not contain API credentials or private MCP configuration values.

## Repository guidance

- `AGENTS.md` contains Next.js-generated agent guidance. Its contents state that Next.js regenerates the block and that the installed documentation under `node_modules/next/dist/docs/` must be consulted before changing Next.js-specific behavior.
- `README.md` documents the PostgreSQL/Prisma setup and chat behavior.
- No project-authored `CLAUDE.md`, Cursor rules, `.github/agents/`, repository-local skills, reusable prompt templates, or custom agent command definitions were found at the time this log was written.

## Agents and skills

- No project-specific agent definitions or delegated agents are recorded for this work.
- Copilot-hosted skills are environment-provided rather than committed with this repository. The Firecrawl skill was used for website retrieval in the earlier data-collection work; the Copilot commit skill was invoked for this documentation commit.

## MCP servers

- `firecrawl` - website mapping/retrieval, as requested for the Greedy Adventures site.
- `supabase` - database interaction, as stated by the project owner and present in the user-level Copilot MCP configuration.
- `postgresql_greedy_adventures` - PostgreSQL tools exposed to the session.

MCP server credentials and private config values are intentionally not logged. The two servers found in the local Copilot MCP config were `firecrawl` and `supabase`; the PostgreSQL server was also exposed to this session.

## Commands

Package scripts from `package.json`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create and validate a production build. |
| `npm run start` | Run the production server. |
| `npm run lint` | Run ESLint. |
| `npm run db:generate` | Generate the Prisma client. |
| `npm run db:migrate` | Apply Prisma migrations. |
| `npm run db:seed` | Seed the catalog and imported website content. |

Additional validation used during the recorded implementation included `npx tsc --noEmit`, `npx prisma validate`, `npx prisma migrate status`, and `git diff --check`.

## AI provider

The chat uses Vercel AI SDK with the Groq provider (`@ai-sdk/groq`). The current default model is configured in `src/app/api/chat/route.ts`; `GROQ_API_KEY` is a server-side environment variable and must never be copied into this log.
