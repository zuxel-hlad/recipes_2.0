# Healthy Recipes

A recipe catalogue built with Next.js on top of the public [DummyJSON](https://dummyjson.com/docs/recipes) API. Browse, search and filter recipes, then open one to see its ingredients, steps and cooking details.

## Features

- Recipe list with pagination, search and filtering by tag
- List state kept in the URL, so a page, search or tag can be shared as a link
- Recipe page with ingredients, instructions, timing, calories and rating
- Ukrainian (default) and English interface
- Light, dark and system themes
- Responsive layout

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router) and [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS 4](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) on [Base UI](https://base-ui.com)
- [TanStack Query](https://tanstack.com/query) for data loading and caching
- [nuqs](https://nuqs.dev) for URL state
- [next-intl](https://next-intl.dev) for translations

## Getting started

You need Node.js 20.9 or newer and npm.

```bash
git clone -b dev https://github.com/zuxel-hlad/recipes_2.0.git
cd recipes_2.0
npm install
cp .env.example .env
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

| Variable              | Description                    | Example                 |
| --------------------- | ------------------------------ | ----------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the API (required) | `https://dummyjson.com` |

The value is built into the app, so rebuild after changing it. It is visible in the browser: do not put secrets in it.

## Scripts

| Command                | What it does                            |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Start the development server            |
| `npm run build`        | Create a production build               |
| `npm run start`        | Serve the production build              |
| `npm run lint`         | Check the code with ESLint              |
| `npm run format`       | Format all files with Prettier          |
| `npm run format:check` | Check formatting without changing files |

## Project structure

```text
src/
├── app/          routes, root layout and global styles
├── components/   features (recipes), layout and page sections
├── providers/    client-side providers
├── shared/       reusable UI, services, hooks, i18n and theme
└── proxy.ts      language and theme cookies
```

[AGENTS.md](AGENTS.md) describes the architecture, conventions and known pitfalls in detail.

## Production

```bash
npm run build
npm run start
```

`NEXT_PUBLIC_API_URL` must be set before the build.

## Contributing

1. Create a branch from `dev`.
2. Before opening a pull request, run:

   ```bash
   npm run lint
   npm run format:check
   npm run build
   npx tsc --noEmit
   ```

3. Write commit messages in the [Conventional Commits](https://www.conventionalcommits.org) style, for example `feat(recipes): add search`.
4. Open the pull request against `dev`.

## Credits

Recipe data and images come from [DummyJSON](https://dummyjson.com). Designed and developed by Stanislav Shchelokov.
