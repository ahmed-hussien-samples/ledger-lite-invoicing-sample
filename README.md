# Ledger Lite: invoicing and accounting lite (sample project)

A sample business app for a fictional company, by Ahmed Hussien (Cairo). All data is fictional demo data. No real company or client is involved.

Customers, invoices with line items, VAT, paid amount and balance (printable tax invoice / save as PDF), expenses with input VAT, and tax-ready reports (sales and output VAT by month, expenses and input VAT by month, expenses by category, receivables by customer) with CSV export. Dashboard with outstanding, overdue and expense totals. Roles: admin, accountant, staff, viewer. English and Arabic (RTL), light and dark, mobile first.
**VAT:** the default rate is 14 percent (Egypt) and is editable per invoice and per expense, and per client by changing the `default` in `schema.ts`. Reports sum what is recorded; they are a working summary for an accountant, not a filed tax return. Check local rules before using them for filing.

- `web/`: React 18 + Vite + TypeScript + Tailwind, English and Arabic (RTL), light and dark. Deployed on GitHub Pages.
- `api/`: Hono on Cloudflare Workers with Neon Postgres. A generic schema-driven API: tables, validation, roles, computed fields and hooks come from `web/schema.ts` and `web/app.config.ts`.

Each browser gets its own private demo workspace, seeded on first visit. "Reset sample data" (admin) re-seeds it. Demo logins are shown on the sign-in page (password `demo1234`).

Live: https://ahmed-hussien-samples.github.io/ledger-lite-invoicing-sample/

Run: `cd web && npm i && VITE_API_URL=<api url> npm run dev`. API secrets: DATABASE_URL, ADMIN_KEY, SESSION_SECRET. Demo-only password hashing, not for real accounts.

## Image credits
Login photo: "Desktop with laptop and calculator (Unsplash).jpg", CC0, https://commons.wikimedia.org/wiki/File:Desktop_with_laptop_and_calculator_(Unsplash).jpg
