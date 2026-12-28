# SaaS Ops Platform

A monorepo for the SaaS operations platform, built with Next.js, React, and TypeScript.

## Project Structure

```
apps/
  web/                            — Next.js 16 frontend (React 19, Tailwind CSS 4)
    src/
      app/
        layout.tsx                — Root layout
        page.tsx                  — Home / landing page
        globals.css               — Global styles
        api/
          incidents/
            route.ts              — GET, POST /api/incidents
        (auth)/                   — Auth route group (no layout chrome)
          login/page.tsx          — /login
          register/page.tsx       — /register
        (dashboard)/              — Dashboard route group
          layout.tsx              — Sidebar + Header shell
          dashboard/page.tsx      — /dashboard
          incidents/page.tsx      — /incidents
          settings/page.tsx       — /settings
          team/page.tsx           — /team
          workspace/[id]/page.tsx — /workspace/:id
      components/
        Header.tsx                — Top nav bar
        HeaderSearch.tsx          — Search widget in header
        Sidebar.tsx               — Side navigation
      lib/
        api.ts                    — apiFetch helper
        env.ts                    — Zod-validated env vars
  api/                            — API service (placeholder)
packages/
  shared/                         — Shared utilities and types
    src/
      lib/
        api.ts                    — ApiResponse, Paginated types
        env.ts                    — Shared env helpers
        result.ts                 — Result type util
      schemas/
        incident.ts               — IncidentSchema, IncidentSeverity, IncidentStatus
        organization.ts           — OrganizationSchema, CreateOrganizationSchema, OrgPlan
        user.ts                   — UserSchema, UserRole, InviteUserSchema
```

## Screenshots

![Dashboard](docs/screenshots/dashboard-day5.png)

## Getting Started

```bash
# Install dependencies
npm install

# Start the web app in development mode
cd apps/web
npm run dev
```

## Scripts

| App | Command         | Description             |
| --- | --------------- | ----------------------- |
| web | `npm run dev`   | Start dev server        |
| web | `npm run build` | Production build        |
| web | `npm run start` | Start production server |
| web | `npm run lint`  | Run ESLint              |

## Tech Stack

- **Framework:** Next.js 16
- **UI:** React 19, Tailwind CSS 4
- **Language:** TypeScript 5
- **Linting:** ESLint, Prettier

## License

ISC
