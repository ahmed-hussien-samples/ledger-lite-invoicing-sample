// ===== RE-SKIN HERE: brand, colours, languages, modules, roles, dashboard, reports =====
import type { AppConfig } from './shared/types.ts';
import { makeTheme } from './shared/theme.ts';

export const config: AppConfig = {
  brand: {
    name: { en: 'Ledger Lite', ar: 'ليدجر لايت' },
    tagline: { en: 'Invoices, expenses, tax-ready reports', ar: 'فواتير ومصروفات وتقارير جاهزة للضريبة' },
    logo: import.meta.env.BASE_URL + 'logo.svg',          // light-background logo; /logo-dark.svg is used on dark surfaces
    logoDark: import.meta.env.BASE_URL + 'logo-dark.svg',
    currency: 'EGP',
  },
  theme: (() => { const t = makeTheme({ primary: '#166534', primaryDark: '#4ade80', primaryDarkText: '#052e16', sidebar: '#10261a', sidebarDark: '#08120d' }); t.light.background = '#f3f4ee'; t.light.muted = '#e8eae0'; t.light.border = '#d5d9c8'; t.light['muted-foreground'] = '#566052'; t.light.card = '#fdfdf9'; return t; })(),
  languages: { enabled: ['en', 'ar'], default: 'en' },
  modules: { customers: true, invoices: true, expenses: true, reports: true },
  roles: [
    { key: 'admin', label: { en: 'Admin', ar: 'مدير النظام' } },
    { key: 'accountant', label: { en: 'Accountant', ar: 'محاسب' } },
    { key: 'staff', label: { en: 'Staff', ar: 'موظف' } },
    { key: 'viewer', label: { en: 'Viewer', ar: 'مشاهد' } },
  ],
  sampleBanner: true,
  whatsappTemplate: {
    en: 'Hi {name}, a friendly reminder about your open invoice. Please let us know when payment is planned.',
    ar: 'مرحباً {name}، تذكير ودّي بخصوص فاتورتكم المفتوحة. نرجو إبلاغنا بموعد السداد.',
  },
  dashboard: {
    cards: [
      { label: { en: 'Invoiced (issued)', ar: 'المفوتر (الصادر)' }, entity: 'invoices', agg: 'sum', field: 'total', format: 'money', where: { field: 'status', notIn: ['draft', 'void'] } },
      { label: { en: 'Outstanding', ar: 'مستحق التحصيل' }, entity: 'invoices', agg: 'sum', field: 'balance', format: 'money', where: { field: 'status', in: ['sent', 'overdue'] } },
      { label: { en: 'Overdue invoices', ar: 'فواتير متأخرة' }, entity: 'invoices', agg: 'count', where: { field: 'status', in: ['overdue'] } },
      { label: { en: 'Expenses', ar: 'المصروفات' }, entity: 'expenses', agg: 'sum', field: 'amount', format: 'money' },
    ],
    charts: [
      { label: { en: 'Invoice value by status', ar: 'قيمة الفواتير حسب الحالة' }, entity: 'invoices', groupBy: 'status', agg: 'sum', field: 'total' },
      { label: { en: 'Expenses by category', ar: 'المصروفات حسب النوع' }, entity: 'expenses', groupBy: 'category', agg: 'sum', field: 'amount' },
    ],
  },
  reports: [
    { key: 'sales-tax', label: { en: 'Sales and output VAT by month', ar: 'المبيعات وضريبة المخرجات شهرياً' }, entity: 'invoices', dateField: 'date', period: 'month', sumFields: ['subtotal', 'tax', 'total'], where: { field: 'status', notIn: ['draft', 'void'] } },
    { key: 'expense-tax', label: { en: 'Expenses and input VAT by month', ar: 'المصروفات وضريبة المدخلات شهرياً' }, entity: 'expenses', dateField: 'date', period: 'month', sumFields: ['net', 'tax', 'amount'] },
    { key: 'expense-cat', label: { en: 'Expenses by category and month', ar: 'المصروفات حسب النوع والشهر' }, entity: 'expenses', dateField: 'date', period: 'month', groupField: 'category', sumFields: ['amount'] },
    { key: 'receivables', label: { en: 'Receivables by customer', ar: 'المستحقات حسب العميل' }, entity: 'invoices', dateField: 'date', period: 'none', groupField: 'customer_id', sumFields: ['total', 'paid', 'balance'], where: { field: 'status', notIn: ['draft', 'void'] } },
  ],
  nav: [{ page: 'dashboard' }, { entity: 'invoices' }, { entity: 'customers' }, { entity: 'expenses' }, { page: 'reports' }, { page: 'users' }],
};
