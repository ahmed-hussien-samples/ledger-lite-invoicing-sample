# Ledger Lite: invoicing and accounting lite

Customers, invoices with line items, VAT, paid amount and balance (printable tax invoice / save as PDF), expenses with input VAT, and tax-ready reports (sales and output VAT by month, expenses and input VAT by month, expenses by category, receivables by customer) with CSV export. Dashboard with outstanding, overdue and expense totals. Roles: admin, accountant, staff, viewer. English and Arabic (RTL), light and dark, mobile first.

**VAT:** the default rate is 14 percent (Egypt) and is editable per invoice and per expense, and per client by changing the `default` in `schema.ts`. Reports sum what is recorded; they are a working summary for an accountant, not a filed tax return. Check local rules before using them for filing.

**Known gaps:** no automatic overdue flagging (status is set by hand), no partial-payment history (one "paid so far" amount), single currency, no e-invoice (ETA) submission, no email sending. The Postgres adapter was not run against a live Postgres in this build.

