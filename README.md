# Reconcilr

Stripe + Square + PayPal → bank reconciliation, no QuickBooks required.

## Stack

- Next.js 16 + React 19
- Tailwind CSS v4
- Supabase (database + auth)
- TypeScript

## Getting started

1. Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Apply the database migration:

   ```bash
   npx supabase db push
   ```

   Or run the SQL manually from `supabase/migrations/001_initial.sql`.

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
src/
  app/
    page.tsx           # Landing page
    layout.tsx         # Root layout
    globals.css        # Tailwind import
    dashboard/
      page.tsx         # Main app
  lib/
    db/
      schema.ts        # TypeScript interfaces
supabase/
  migrations/
    001_initial.sql    # Initial schema + RLS
```

## Notes

- The dashboard currently uses demo data for the reconciliation workflow.
- Connect your payment processors and bank to enable live syncing.
- Pricing tiers: Starter ($19/mo), Pro ($49/mo), Business ($199/mo).
