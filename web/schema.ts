import type { Entity } from './shared/types.ts';
const ALL = ['admin', 'accountant', 'staff', 'viewer'];
const WRITE = ['admin', 'accountant', 'staff'];
const DEL = ['admin', 'accountant'];
export const entities: Entity[] = [
  {
    key: 'customers', module: 'customers', icon: 'Contact', label: { singular: { en: 'Customer', ar: 'عميل' }, plural: { en: 'Customers', ar: 'العملاء' } },
    titleField: 'name', roles: { read: ALL, write: WRITE, delete: DEL },
    fields: [
      { key: 'name', type: 'text', required: true, list: true, label: { en: 'Name', ar: 'الاسم' } },
      { key: 'phone', type: 'phone', list: true, label: { en: 'Phone (with country code)', ar: 'الهاتف (مع رمز الدولة)' } },
      { key: 'email', type: 'email', list: true, label: { en: 'Email', ar: 'البريد الإلكتروني' } },
      { key: 'tax_id', type: 'text', list: true, label: { en: 'Tax ID', ar: 'الرقم الضريبي' } },
      { key: 'address', type: 'textarea', label: { en: 'Address', ar: 'العنوان' } },
    ],
  },
  {
    key: 'invoices', module: 'invoices', icon: 'Receipt', label: { singular: { en: 'Invoice', ar: 'فاتورة' }, plural: { en: 'Invoices', ar: 'الفواتير' } },
    titleField: 'number', statusField: 'status', printable: { title: { en: 'Tax invoice', ar: 'فاتورة ضريبية' }, partyField: 'customer_id', numberField: 'number', dateField: 'date' },
    roles: { read: ALL, write: WRITE, delete: DEL }, sort: { field: 'date', dir: 'desc' },
    fields: [
      { key: 'number', type: 'text', required: true, list: true, label: { en: 'Invoice no.', ar: 'رقم الفاتورة' } },
      { key: 'customer_id', type: 'ref', ref: 'customers', required: true, list: true, label: { en: 'Customer', ar: 'العميل' } },
      { key: 'date', type: 'date', required: true, list: true, label: { en: 'Date', ar: 'التاريخ' } },
      { key: 'due', type: 'date', list: true, label: { en: 'Due date', ar: 'تاريخ الاستحقاق' } },
      { key: 'status', type: 'select', required: true, list: true, default: 'draft', label: { en: 'Status', ar: 'الحالة' }, options: [
        { value: 'draft', label: { en: 'Draft', ar: 'مسودة' }, tone: 'gray' }, { value: 'sent', label: { en: 'Sent', ar: 'مرسلة' }, tone: 'blue' },
        { value: 'paid', label: { en: 'Paid', ar: 'مدفوعة' }, tone: 'green' }, { value: 'overdue', label: { en: 'Overdue', ar: 'متأخرة' }, tone: 'red' },
        { value: 'void', label: { en: 'Void', ar: 'ملغاة' }, tone: 'gray' }] },
      { key: 'items', type: 'items', label: { en: 'Line items', ar: 'البنود' }, default: [] },
      { key: 'subtotal', type: 'money', computed: { op: 'items', from: 'items' }, label: { en: 'Subtotal', ar: 'المجموع الفرعي' } },
      { key: 'tax_rate', type: 'number', default: 14, label: { en: 'VAT %', ar: 'ضريبة القيمة المضافة %' } },
      { key: 'tax', type: 'money', computed: { op: 'pct', of: 'subtotal', rate: 'tax_rate' }, label: { en: 'VAT', ar: 'الضريبة' } },
      { key: 'total', type: 'money', list: true, computed: { op: 'sum', add: ['subtotal', 'tax'] }, label: { en: 'Total', ar: 'الإجمالي' } },
      { key: 'paid', type: 'money', default: 0, label: { en: 'Paid so far', ar: 'المدفوع' } },
      { key: 'balance', type: 'money', list: true, computed: { op: 'sum', add: ['total'], sub: ['paid'] }, label: { en: 'Balance due', ar: 'المتبقي' } },
    ],
  },
  {
    key: 'expenses', module: 'expenses', icon: 'Wallet', label: { singular: { en: 'Expense', ar: 'مصروف' }, plural: { en: 'Expenses', ar: 'المصروفات' } },
    titleField: 'vendor', roles: { read: ALL, write: WRITE, delete: DEL }, sort: { field: 'date', dir: 'desc' },
    fields: [
      { key: 'date', type: 'date', required: true, list: true, label: { en: 'Date', ar: 'التاريخ' } },
      { key: 'vendor', type: 'text', required: true, list: true, label: { en: 'Vendor', ar: 'المورد' } },
      { key: 'category', type: 'select', required: true, list: true, default: 'other', label: { en: 'Category', ar: 'النوع' }, options: [
        { value: 'rent', label: { en: 'Rent', ar: 'إيجار' } }, { value: 'salaries', label: { en: 'Salaries', ar: 'رواتب' } }, { value: 'supplies', label: { en: 'Supplies', ar: 'مستلزمات' } },
        { value: 'transport', label: { en: 'Transport', ar: 'مواصلات' } }, { value: 'utilities', label: { en: 'Utilities', ar: 'مرافق' } }, { value: 'marketing', label: { en: 'Marketing', ar: 'تسويق' } }, { value: 'other', label: { en: 'Other', ar: 'أخرى' } }] },
      { key: 'net', type: 'money', required: true, list: true, label: { en: 'Net amount', ar: 'المبلغ قبل الضريبة' } },
      { key: 'tax_rate', type: 'number', default: 14, label: { en: 'VAT % (0 if none)', ar: 'الضريبة % (0 إن لا توجد)' } },
      { key: 'tax', type: 'money', computed: { op: 'pct', of: 'net', rate: 'tax_rate' }, label: { en: 'Input VAT', ar: 'ضريبة المدخلات' } },
      { key: 'amount', type: 'money', list: true, computed: { op: 'sum', add: ['net', 'tax'] }, label: { en: 'Total paid', ar: 'الإجمالي المدفوع' } },
      { key: 'note', type: 'textarea', label: { en: 'Note', ar: 'ملاحظة' } },
    ],
  },
];
