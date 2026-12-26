# SaaS Ops Platform

A monorepo for the SaaS operations platform, built with Next.js, React, and TypeScript.

## Project Structure

```
apps/
  web/       — Next.js 16 frontend (React 19, Tailwind CSS 4)
  api/       — API service (placeholder)
packages/
  shared/    — Shared utilities and types
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the web app in development mode
cd apps/web
npm run dev
```

## Scripts

| App | Command | Description |
|-----|---------|-------------|
| web | `npm run dev` | Start dev server |
| web | `npm run build` | Production build |
| web | `npm run start` | Start production server |
| web | `npm run lint` | Run ESLint |

## Tech Stack

- **Framework:** Next.js 16
- **UI:** React 19, Tailwind CSS 4
- **Language:** TypeScript 5
- **Linting:** ESLint, Prettier

## License

ISC
