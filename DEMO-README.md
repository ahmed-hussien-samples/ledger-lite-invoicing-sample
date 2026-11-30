# ledger-lite-invoicing-sample  (Ledger Lite invoicing)
Static browser-only demo. Nothing is published. Fictional data only.
- Repo name: ledger-lite-invoicing-sample
- Vite base: /ledger-lite-invoicing-sample/   (hash routing, no 404 fallback needed)
- Build output folder: dist/   (deploy workflow in .github/workflows/deploy.yml, Pages)
- Pages: Dashboard, Invoices, Customers, Expenses, Reports, Users
- Demo logins: admin@demo.test, accountant@demo.test, staff@demo.test, viewer@demo.test (all password demo1234)
- How it works: the original Express API code runs inside the page (in-page router + sql.js). Data is saved in this browser's localStorage only; clearing site data resets it.
- Not functional in demo mode: No real email/SMS/WhatsApp sending (WhatsApp buttons only open a link), no server, no cross-device sync, fake password hashing; Reset sample data button restores the seed
- A SAMPLE / DEMO banner is shown on every page. EN/AR and light/dark work.
