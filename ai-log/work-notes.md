# Project Work Notes

## Starting point

The homepage recreation and floating chat entry point were already in place. The owner asked to proceed incrementally: establish PostgreSQL/Prisma content first, then connect a grounded chatbot, while keeping the existing homepage and chat experience.

## Planning and implementation sequence

1. Establish PostgreSQL access and Prisma schema/migrations.
2. Import the official website content and normalize destination, package, FAQ, and media information so it can be fetched in focused queries.
3. Add bounded database search and chat tools rather than putting the entire catalog in every model request.
4. Build the chat API and cards for relevant adventures, package details, and media.
5. Keep side effects explicit: the model may prepare a booking card, but the visitor must confirm before a pending request is saved; callback requests use a separate endpoint.
6. Validate with lint, TypeScript/build checks, database migration checks, API smoke tests, and browser layout checks where possible.
7. Switch providers when the owner clarified they meant Groq rather than xAI's Grok, and verify the development server and provider integration.

## Why the code is structured this way

- `prisma/schema.prisma`, migrations, and seed/import scripts define durable, queryable catalog and request data.
- `src/lib/knowledge.ts` and `src/lib/chat-tools.ts` isolate retrieval from HTTP and presentation code. Retrieval is bounded and scoped to the visitor's question.
- `src/app/api/chat/route.ts` owns model setup, request validation, grounding instructions, streaming, and tool orchestration.
- `src/components/ChatPanel.tsx` manages temporary client-side conversation state. The widget is unmounted on close, so its session history is discarded rather than persisted.
- `src/components/ChatCards.tsx` renders typed tool results as package, media, source, and booking cards.
- `src/app/api/bookings/route.ts` and `src/app/api/contact/route.ts` keep writes separate from model tool execution. Booking writes require explicit visitor submission and remain pending for human review.

This separation keeps database access and secrets server-side, keeps the model's context focused, and prevents a generated response from silently creating a booking.
