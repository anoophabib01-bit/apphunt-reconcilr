# Agent Handoff — Reconcilr

## What This App Is

Reconcilr is an AI payment reconciler. It connects Stripe, Square, and PayPal to your bank account and automatically matches processor transactions to bank deposits — flagging discrepancies with suggested resolutions. No QuickBooks, no Xero, no spreadsheet hacks.

**Pipeline:** Connect processors → Sync transactions → Rule-based + LLM matching → Flag discrepancies → Export report.

**Current status:** Scaffolded + deployed. Landing page, auth, dashboard shell exist and are live. Core matching engine and payment connectors are not built.

## Key Decisions Already Made

- **Auth:** Supabase Auth with auto-confirmed email
- **Bank connections:** Plaid (US/CA) + CSV/OFX fallback
- **Payment APIs:** Stripe, Square, PayPal REST APIs
- **Matching:** Custom TypeScript engine (rule-based + LLM-assisted fuzzy match)
- **LLM:** OpenAI GPT-4o (fuzzy matching, discrepancy explanation)
- **Payments:** Stripe

## Live Deployment

**URL:** https://reconcilr-production.up.railway.app

| Field | Value |
|---|---|
| Project ID | `528b648b-227a-42bd-8bc2-7b62a9061581` |
| Service ID | `31eaae4f-346e-4c80-ae38-996eacc5704f` |
| Environment | production |
| Region | sfo |
| Status | ✅ Online |
| Last deployed | 2026-12-26 13:51 IST |

> **⚠️ Env vars not yet configured** on Railway — Supabase, OpenAI, Plaid, Stripe, Square, PayPal all need to be added. Only `PORT` and Railway defaults are set.

## File Structure

```
src/app/
├── (auth)/
│   ├── login/page.tsx
│   └── signup/page.tsx
├── dashboard/page.tsx              # Overview: match rate, discrepancies
├── components/
│   ├── ConnectionCard.tsx           # Connect Stripe/Square/PayPal
│   ├── ReconciliationTable.tsx      # Matched/unmatched transactions
│   ├── MatchBadge.tsx               # Match status indicator
│   ├── DiscrepancyFlag.tsx          # Flagged items with suggestions
│   ├── CookieConsent.tsx
│   ├── Navbar.tsx / Footer.tsx
│   └── animations/
└── lib/
    ├── supabase.ts / supabase-server.ts
    └── db/schema.ts

supabase/
└── migrations/001_initial.sql
```

## What Needs Building

### P0 — Core Features
1. Stripe OAuth connect flow + transaction fetcher
2. Square OAuth connect flow + transaction fetcher
3. PayPal OAuth connect flow + transaction fetcher
4. Plaid Link integration + transaction fetcher
5. CSV/OFX bank statement upload + parsing
6. Transaction normalization layer (unify formats across processors + banks)
7. Rule-based matching engine (exact + near match)
8. LLM-assisted fuzzy matching for edge cases
9. Discrepancy flagging + categorization
10. Reconciliation dashboard + report export (PDF/CSV)

### P1 — Polish
11. Match confidence scoring
12. Manual override (confirm/reject/adjust matches)
13. Email notifications (weekly reconciliation digest)
14. Scheduled reconciliation (daily/weekly auto-run)

## Full Plan

See `apphunt-suite/plans/Reconcilr.md` for the complete architecture, matching engine design, and week-by-week build plan.

## Env Vars

See `.env.local.example`. Key additions:
- `PLAID_CLIENT_ID` + `PLAID_SECRET` — Bank connections
- `STRIPE_SECRET_KEY` — Stripe
- `SQUARE_ACCESS_TOKEN` — Square
- `PAYPAL_CLIENT_ID` + `PAYPAL_CLIENT_SECRET` — PayPal

## How to Continue

1. Read `apphunt-suite/plans/Reconcilr.md`
2. Start with Stripe connector (most common use case)
3. `npm run dev` → http://localhost:3000
