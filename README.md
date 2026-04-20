# SumUp People Directory

A modern employee directory prototype built on a Workday-style data schema.
Live demo: [your-vercel-url.vercel.app](https://your-vercel-url.vercel.app)

---

## The Problem

Workday is the system of record for people data at most large companies —
but its built-in UI is slow, hard to navigate, and not built for the way
employees actually use it (quick lookups, finding who's on which team,
understanding reporting structures).

The People Tech team faces this problem at scale: 1,000+ employees
across 34 countries. A modern web app that sits on top of Workday's data
layer — while keeping Workday as the source of truth — solves it.

---

## Approach

Build a fast, searchable, filterable employee directory as a React web app.
Structure the data layer so that swapping from mock data to a real Workday
API requires zero changes to any component. The Employee interface is the
contract between the UI and the data source.

---

## What I Built

- Searchable employee directory — search by name or role in real time
- Department filter buttons — generated dynamically from the data (no hardcoding)
- Employee cards — avatar with initials, role, location, department badge
- Detail modal — click any card to see manager, email, start date, and location
- Empty state — meaningful message when no results match
- Responsive layout — 1 column on mobile, up to 4 columns on desktop

---

## Tech Choices and Why

| Technology | Why I chose it |
|---|---|
| **Next.js 14 (App Router)** | Industry-standard React framework. App Router enables server components for future data fetching — API calls stay server-side and credentials never reach the browser. |
| **TypeScript** | The `Employee` interface is the core architectural decision. It enforces the data contract between the UI and the data source at compile time. Typos and schema mismatches become build errors, not runtime bugs in production. |
| **Tailwind CSS** | Utility-first styling means every style decision is visible inline on the element. No context-switching between JSX and CSS files. Fast to iterate, easy to review in code review. |
| **shadcn/ui** | Copy-paste component architecture — I own the code, not a library version. The Dialog component gives accessible modal behaviour (Escape key, focus trapping, scroll lock) for free. |
| **useMemo for filtering** | With 12 mock employees the gain is negligible. With 3,000 real employees it prevents UI lag. The pattern is right for production scale from day one. |
| **Vercel** | Zero-config deployment for Next.js. Every push to `main` triggers an automatic redeploy. |

---

## The Key Architectural Decision

The `Employee` interface decouples the UI completely from the data source:

```typescript
interface Employee {
  id: string
  name: string
  role: string
  department: string
  manager: string
  startDate: string
  location: string
  email: string
}
```

Today: `import { employees } from './data/employees'`  
Production: `const employees = await fetchFromWorkdayAPI()`

Component code changes zero lines. The interface is the contract.

---

## How to Run Locally

```bash
git clone https://github.com/YOUR_USERNAME/sumup-people-directory.git
cd sumup-people-directory
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

No environment variables required for the mock data version.

---

## What I Would Add With More Time

**Short term**
- Debounced search — wait 300ms after last keystroke before filtering (reduces API calls at scale)
- URL state persistence — `?dept=Payments&search=Felix` so filters survive refresh and can be shared
- Skeleton loading states — pulsing placeholder cards while data loads

**Medium term**
- Real Workday API connection via a Next.js API route (server-side, credentials in env vars)
- Role-based access control — IC sees their team, Manager sees reports, HR sees all
- Org chart view — visual reporting tree alongside the card grid

**Production path**
- Authentication via SumUp SSO (OAuth 2.0 / JWT)
- Authorisation enforced at API route level, never at component level
- Employee data never cached — always fetched fresh from Workday

---

## Built By

Tanishq Singh — [github.com/YOUR_USERNAME](https://github.com/YOUR_USERNAME)  
MSc Project Management & Data Science, HTW Berlin  
Previously: FIS Global, payment infrastructure for UK banks
