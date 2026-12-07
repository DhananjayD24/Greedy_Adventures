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

`db:migrate` applies the checked-in Prisma migration, including catalog read policies and the restricted bookings table. `db:seed` loads the current homepage destinations, packages, feature lists, images, videos, and FAQs; it does not create bookings or availability. The seed can be rerun safely.

The server-only Prisma client is in `src/lib/prisma.ts`. The homepage still renders from `src/lib/data.ts`; database reads will be wired into app features in a later step.

Run the app with `npm run dev`.
