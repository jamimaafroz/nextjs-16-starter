# Next.js Starter

A lean, production-minded frontend starter: **Next.js (App Router) + TypeScript + Tailwind CSS v4**.

## Using this template

1. Click **Use this template** on GitHub (or clone and re-init git).
2. Install and configure:

   ```bash
   nvm use
   npm install
   cp .env.example .env.local
   npm run dev
   ```

3. Edit `src/config/site.ts` (name, description, links) and the palette in `src/app/globals.css`.

## Scripts

| Command             | What it does                  |
| ------------------- | ----------------------------- |
| `npm run dev`       | Start the dev server          |
| `npm run build`     | Production build              |
| `npm run lint`      | Run ESLint                    |
| `npm run typecheck` | Run the TypeScript compiler   |
| `npm run format`    | Format everything w/ Prettier |

## Structure

```
src/
├── app/          Routes, layouts, error and 404 pages, global styles
├── components/
│   └── ui/       Reusable UI building blocks
├── config/       site.ts, the single source of truth for site identity
├── hooks/        Custom React hooks (add when needed)
├── lib/          utils.ts (cn helper), env.ts (validated env vars)
└── types/        Shared TypeScript types (add when needed)
```

## Environment variables

| Variable              | Purpose                    |
| --------------------- | -------------------------- |
| `NEXT_PUBLIC_APP_URL` | Public URL of this app     |
| `NEXT_PUBLIC_API_URL` | Base URL of the backend    |

Missing variables fail the build (see `src/lib/env.ts`). Never put secrets in `NEXT_PUBLIC_*`.

## Theming

Brand colors live in `@theme` in `src/app/globals.css`. Components use semantic tokens
(`bg-primary`, `text-accent`, `text-muted`), so rebranding a client project means editing
that one block.

## Add per project when needed

Not included by default, to keep the template small:

- Testing: Vitest + React Testing Library, Playwright
- Git hooks: Husky + lint-staged + commitlint
- UI kit: shadcn/ui, `next-themes`
- Forms and data: react-hook-form + zod, TanStack Query
- Auth, i18n (`next-intl`), CMS integration
- Error tracking (Sentry), Docker
