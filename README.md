# Ledger Lite: invoicing and accounting lite

Customers, invoices with line items, VAT, paid amount and balance (printable tax invoice / save as PDF), expenses with input VAT, and tax-ready reports (sales and output VAT by month, expenses and input VAT by month, expenses by category, receivables by customer) with CSV export. Dashboard with outstanding, overdue and expense totals. Roles: admin, accountant, staff, viewer. English and Arabic (RTL), light and dark, mobile first.

**VAT:** the default rate is 14 percent (Egypt) and is editable per invoice and per expense, and per client by changing the `default` in `schema.ts`. Reports sum what is recorded; they are a working summary for an accountant, not a filed tax return. Check local rules before using them for filing.

**Known gaps:** no automatic overdue flagging (status is set by hand), no partial-payment history (one "paid so far" amount), single currency, no e-invoice (ETA) submission, no email sending. The Postgres adapter was not run against a live Postgres in this build.

## Run it locally
```
npm install
npm run build
npm start            # http://localhost:8787  (API + app together)
# dev mode: npm run dev
npm test             # API, roles and computed-field tests
```
First start creates `data.db` (SQLite, no setup) and loads sample data. Demo logins are shown on the sign-in page (password `demo1234`).

## Re-skin for a client (one file: `app.config.ts`)
| Switch | Where | What it does |
|---|---|---|
| Name, tagline, currency | `brand` | Product name (EN/AR), tagline, currency code |
| Logo | `brand.logo`, `brand.logoDark` + files in `public/` | Replace `public/logo.svg`, `public/logo-dark.svg`, `public/favicon.svg` |
| Colours | `theme: makeTheme({ primary, primaryDark })` | Solid colours for light and dark. Neutrals live in `shared/theme.ts` |
| Language | `languages.enabled` / `default` | `['en']`, `['ar']` or both. Arabic switches the whole UI to RTL |
| Modules | `modules` | Set a module to `false` to hide it and block its API |
| Roles | `roles` + each entity's `roles` in `schema.ts` | Who can read, write, delete |
| Sample banner | `sampleBanner` | Honest "sample data" banner. Shown only while the database holds sample data |
| Dashboard and reports | `dashboard`, `reports` | Cards, charts, report tables (CSV export) |
| Fields and screens | `schema.ts` | Add or rename fields, statuses and their colours |

## Real data (no sample data)
Start with `SAMPLE_DATA=off ADMIN_EMAIL=you@client.com ADMIN_PASSWORD=<long password> AUTH_SECRET=<random string> npm start`. This skips the sample records and creates one admin.

## Free hosting
- **Render / Railway / Fly free tiers (one Node service):** build command `npm install && npm run build`, start command `npm start`. Set `AUTH_SECRET`.
- **Database:** SQLite file works on a host with a persistent disk. On free tiers with an ephemeral disk, set `DATABASE_URL` to a free Postgres (Neon or Supabase) and run `npm install pg`; the code switches automatically (see `server/db.ts`).
- Nothing in this package is published anywhere. This is source only.
