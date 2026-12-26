# Reconcilr

> Stripe + Square + PayPal → bank reconciliation, no QuickBooks required.

**Stack:** Next.js 16 · Supabase · Plaid · OpenAI · Tailwind 4

---

## What It Does

Reconcilr connects your payment processors (Stripe, Square, PayPal) to your bank account and automatically:

1. **Syncs** — Pulls transactions from all connected processors + bank
2. **Matches** — Rule-based engine (amount + date + reference) + LLM-assisted fuzzy match
3. **Flags** — Identifies unmatched items, duplicates, discrepancies with suggested actions
4. **Reports** — Generates reconciliation reports (matched, unmatched, discrepancies) exportable as PDF/CSV

**The pitch:** "Connect Stripe, Square, and PayPal. Get matched to bank deposits automatically. No QuickBooks, no Xero, no spreadsheet hacks."

## Quick Start

```bash
git clone https://github.com/anoophabib01-bit/apphunt-reconcilr.git
cd reconcilr
npm install
cp .env.local.example .env.local
# Fill in Supabase + Plaid + Stripe/Square/PayPal keys
npm run dev
```

Open http://localhost:3000

## Required Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
SUPABASE_SERVICE_ROLE_KEY=eyJ...

# OpenAI (for fuzzy matching + discrepancy explanation)
OPENAI_API_KEY=sk-...

# Plaid (bank connections)
PLAID_CLIENT_ID=...
PLAID_SECRET=...
PLAID_ENV=sandbox  # or production

# Payment processors
STRIPE_SECRET_KEY=sk_...
SQUARE_ACCESS_TOKEN=...
PAYPAL_CLIENT_ID=...
PAYPAL_CLIENT_SECRET=...

# Stripe webhook
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_...

# Sentry
SENTRY_DSN=https://...
SENTRY_AUTH_TOKEN=...
SENTRY_ORG=...
SENTRY_PROJECT=reconcilr
NEXT_PUBLIC_SENTRY_DSN=https_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Project Structure

```
reconcilr/
├── src/app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── dashboard/page.tsx          # Overview: match rate, discrepancies
│   ├── reconciliations/            # Reconciliation view + history
│   ├── settings/                   # Manage connections
│   └── api/
│       ├── auth/login/route.ts
│       ├── auth/signup/route.ts
│       ├── connections/route.ts    # CRUD for processor/bank connections
│       ├── sync/route.ts           # Trigger transaction sync
│       ├── match/route.ts          # Run matching engine
│       ├── reports/route.ts        # Generate + export reports
│       └── checkout/route.ts
├── src/components/
│   ├── ConnectionCard.tsx          # Connect Stripe/Square/PayPal
│   ├── ReconciliationTable.tsx     # Matched/unmatched transactions
│   ├── MatchBadge.tsx              # Match status indicator
│   ├── DiscrepancyFlag.tsx         # Flagged items with suggestions
│   └── ReportExporter.tsx          # Export PDF/CSV
├── src/lib/
│   ├── supabase/client.ts
│   ├── supabase/server.ts
│   ├── matching/engine.ts          # Core matching logic
│   ├── matching/rules.ts           # Match rules
│   ├── matching/fuzzy.ts           # LLM-assisted fuzzy match
│   ├── connectors/stripe.ts
│   ├── connectors/square.ts
│   ├── connectors/paypal.ts
│   ├── connectors/plaid.ts
│   └── llm/classify.ts             # Discrepancy classification
└── supabase/
    └── migrations/001_initial.sql
```

## Matching Engine

```
Rule-based match (exact):
  - Same amount
  - Date within ±2 business days
  - Matching reference number

Rule-based match (near):
  - Same amount
  - Date within ±5 days
  - Similar reference (fuzzy)

LLM-assisted match (edge cases):
  - Amounts within tolerance
  - Requires reasoning to confirm
  - Returns confidence score

Flagged:
  - Unmatched transactions
  - Potential duplicates
  - Partial deposits
  - Fee discrepancies
```

## Tech Stack

| Layer | Choice |
|---|---|
| Frontend | Next.js 16 + Tailwind 4 + shadcn/ui |
| Auth | Supabase Auth |
| Database | Supabase PostgreSQL |
| Bank connections | Plaid (US/CA) + CSV/OFX fallback |
| Payment APIs | Stripe, Square, PayPal |
| Matching | Custom TypeScript engine |
| LLM | OpenAI GPT-4o (fuzzy match + discrepancy explanation) |
| Payments | Stripe |
| Monitoring | Sentry |
| Hosting | Vercel + Supabase |

## Railway Deployment

Reconcilr is deployed on Railway.

### Live URL

**https://reconcilr-production.up.railway.app**

### Railway Project Details

| Field | Value |
|---|---|
| **Project name** | reconcilr |
| **Project ID** | `528b648b-227a-42bd-8bc2-7b62a9061581` |
| **Environment** | production |
| **Environment ID** | `087e3205-bc8d-4ab1-9091-ac1f6d08be52` |
| **Region** | sfo (San Francisco) |
| **Status** | ✅ Online |
| **Replicas** | 1 running, 0 crashed |

### Service Details

| Field | Value |
|---|---|
| **Service name** | reconcilr |
| **Service ID** | `31eaae4f-346e-4c80-ae38-996eacc5704f` |
| **Latest deployment ID** | `486564ce-9383-4385-be2a-ad145faba1e2` |
| **Deployment status** | ✅ SUCCESS |
| **Last deployed** | 2026-12-26 13:51:18 IST |
| **Public domain** | `reconcilr-production.up.railway.app` |
| **Internal domain** | `reconcilr.railway.internal` |
| **Port** | 3000 |
| **Build system** | Nixpacks (auto-detected from package.json) |
| **Start command** | `next start` |

### Environment Variables on Railway

Currently set:

| Variable | Value |
|---|---|
| `PORT` | 3000 |
| `RAILWAY_*` | Auto-injected by Railway |

> **⚠️ Action required:** Supabase, OpenAI, Plaid, Stripe, Square, and PayPal env vars are **not yet configured**. Add them via:
> ```bash
> railway variables set NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
> railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
> railway variables set SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
> railway variables set OPENAI_API_KEY=sk-...
> railway variables set PLAID_CLIENT_ID=...
> railway variables set PLAID_SECRET=...
> railway variables set STRIPE_SECRET_KEY=sk_...
> railway variables set SQUARE_ACCESS_TOKEN=...
> railway variables set PAYPAL_CLIENT_ID=...
> railway variables set PAYPAL_CLIENT_SECRET=...
> ```

### Common Commands

```bash
railway logs          # Tail live logs
railway open          # Open in browser
railway shell         # SSH into container
railway redeploy      # Force redeploy
railway variables     # List all env vars
railway variables set KEY=value  # Set env var
```

## Product Hunt Strategy

- **Category:** Developer Tools (9.2% top-5 rate — 6x better than Productivity)
- **Tagline:** "Stripe + Square + PayPal → bank reconciliation, no QuickBooks required"
- **Comment hook:** "I spent X hours matching Stripe deposits this month" — visceral pain

See the full strategy in the [apphunt-suite](https://github.com/anoophabib01-bit/apphunt-suite) repo.

## License

MIT
