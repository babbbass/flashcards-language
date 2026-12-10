# Flashcards

Learn a language with spaced-repetition flashcards. Pick the cards you want to learn in an
Inbox, discover them once, then review them when they are due (FSRS scheduling), with a
daily streak. The interface speaks the language you study (English, Spanish).

Installable as an app (web app manifest), signed-in only.

## Stack

- Next.js 16 (App Router, Cache Components), React 19, TypeScript 7
- Tailwind CSS 4 + shadcn/ui (Base UI), neo-brutalist theme
- Prisma 7 on SQLite through libSQL: a local file in development, Turso in production
- Clerk for authentication
- ts-fsrs for scheduling, zod for validation, Biome for lint and format

Conventions for contributors (human or AI) live in [`AGENTS.md`](AGENTS.md).

## Run it locally

Requirements: Node.js 22.12+ and pnpm 10.

```bash
pnpm install               # also generates the Prisma client
cp .env.example .env.local # then fill in your Clerk keys
pnpm db:migrate            # creates prisma/dev.db
pnpm cards:import          # loads the card catalog (content/<lang>/*.json)
pnpm dev                   # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `pnpm dev` / `pnpm build` / `pnpm start` | Next.js |
| `pnpm lint` / `pnpm format` / `pnpm typecheck` | Biome check, Biome fix, tsc |
| `pnpm test` / `pnpm test:watch` | Jest unit tests (`tests/unit`) |
| `pnpm db:migrate` | Create and apply a migration locally (`prisma migrate dev`) |
| `pnpm db:deploy` | Apply pending migrations to the database in `DATABASE_URL` (Turso) |
| `pnpm cards:import` | Upsert the card catalog (`--dry-run` to validate only) |
| `pnpm db:studio` | Browse the database |

## Deploy (Vercel + Turso + Clerk)

### 1. Database (Turso)

With the [Turso CLI](https://docs.turso.tech/cli/introduction):

Create it close to where the server runs (`turso db locations` lists the codes), and put the
Vercel functions next to it (Project Settings → Functions → Function Region). Queries are sent
one at a time, so the distance between the two is paid on every one of them.

```bash
turso db create flashcards
turso db show flashcards --url      # → DATABASE_URL (libsql://…)
turso db tokens create flashcards   # → DATABASE_AUTH_TOKEN
```

Then create the tables and load the cards from your machine. Variables set on the command
line win over `.env.local`, so this targets Turso without touching your local setup:

```bash
DATABASE_URL="libsql://…" DATABASE_AUTH_TOKEN="…" pnpm db:deploy
DATABASE_URL="libsql://…" DATABASE_AUTH_TOKEN="…" pnpm cards:import
```

`prisma migrate deploy` cannot reach a remote libSQL server; `pnpm db:deploy` does the same
job and records the migrations in Prisma's own `_prisma_migrations` table.

### 2. Authentication (Clerk)

- A **development** instance works on a `*.vercel.app` URL as is: good for a demo, with
  Clerk's "development mode" badge and its user limits.
- A **production** instance needs a domain you own (DNS records given by Clerk). Use its
  `pk_live_…` / `sk_live_…` keys once the domain is set up.

### 3. Vercel

Import the GitHub repository in Vercel (framework: Next.js, settings left as detected:
pnpm, `pnpm build`). Add the environment variables for **Production** and **Preview**:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | `libsql://…` (needed at build time too: the Prisma client is created on import) |
| `DATABASE_AUTH_TOKEN` | Turso token |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key (inlined at build: redeploy after a change) |
| `CLERK_SECRET_KEY` | Clerk secret key |

Preview deployments use the same database unless you give them their own `DATABASE_URL`
(a second Turso database is safer once real users sign up).

### Later deploys

Pushing to `main` deploys. When a change brings a new migration, run `pnpm db:deploy`
against Turso **before** merging, and keep the migration compatible with the code still
running (add first, remove in a later deploy). Migrations are not run by the build on
purpose: a preview build would otherwise migrate the production database.
