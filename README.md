# TrialFlow

TrialFlow is a frontend-first MVP for oncology trial coordinators. It demonstrates how messy patient packets can be turned into a structured metastatic breast cancer summary, matched against a curated trial set, and converted into a coordinator-ready prescreen note.

## Product overview

TrialFlow is intentionally narrow:

- Single disease area: metastatic breast cancer
- Coordinator-facing workflow, not a physician diagnosis tool
- Mock patient packets and deterministic extraction
- Explainable trial ranking with blockers and missing info
- Fully local demo data with no auth or external APIs

The MVP is optimized for product feel:

- Polished landing page with product preview
- Three-panel coordinator workspace
- Simulated analysis/loading states
- Interactive ranked trial list with details drawer
- Export-style prescreen note view
- Responsive card-based healthcare SaaS UI

## Tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Radix UI primitives in a shadcn-style component structure
- lucide-react icons
- Framer Motion
- Local mock data in TypeScript

## Routes

- `/` landing page
- `/workspace` interactive TrialFlow demo workspace

## Demo data

The app ships with:

- 4 demo metastatic breast cancer patients
- 12 curated trial profiles
- Mock oncology note, pathology, and genomics snippets
- Deterministic ranking and note generation logic

Mock data lives in:

- `lib/mock-data.ts`
- `lib/matching.ts`
- `lib/types.ts`

## Getting started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Implementation notes

- The upload flow is simulated to keep the MVP frontend-first and demo-friendly.
- Trial scoring is deterministic and intentionally explainable rather than clinically authoritative.
- All outputs are framed as prescreening support, not final eligibility decisions.

## Project structure

```text
app/
  page.tsx
  workspace/page.tsx
components/
  providers/
  trialflow/
  ui/
lib/
  mock-data.ts
  matching.ts
  types.ts
  utils.ts
```
