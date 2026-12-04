import { useEffect, useState, useCallback } from 'react';
import { Check } from 'lucide-react';
import type { Entity } from '../../shared/types.ts';
import { api } from '../lib/api.ts';
import { useAuth } from '../lib/auth.tsx';
import { useI18n } from '../lib/i18n.tsx';
import { cn } from '../lib/utils.ts';

type Row = Record<string, any>;
const CAT: Record<string, [string, string]> = { rent: ['Rent', 'إيجار'], salaries: ['Salaries', 'رواتب'], supplies: ['Supplies', 'مستلزمات'], transport: ['Transport', 'نقل'], utilities: ['Utilities', 'مرافق'], marketing: ['Marketing', 'تسويق'], other: ['Other', 'أخرى'] };

// Statement-style home: balance outstanding, open invoices you can settle (real server write), and expenses as ruled ledger lines.
export function Dashboard({ entities }: { entities: Entity[] }) {
  const { money, lang } = useI18n();
  const { user } = useAuth();
  const ar = lang === 'ar';
  const [inv, setInv] = useState<Row[] | null>(null);
  const [cus, setCus] = useState<Row[]>([]);
  const [exp, setExp] = useState<Row[]>([]);
  const [busy, setBusy] = useState('');
  const canWrite = !!entities.find((e) => e.key === 'invoices')?.roles.write.includes(user?.role ?? '');
  const load = useCallback(async () => {
    const [i, c, e] = await Promise.all([api<Row[]>('/e/invoices'), api<Row[]>('/e/customers'), api<Row[]>('/e/expenses')]);
    setInv(i); setCus(c); setExp(e);
  }, []);
  useEffect(() => { load().catch(() => setInv([])); }, [load]);
  if (!inv) return null;
  const name = new Map(cus.map((c) => [c.id, c.name]));
  const issued = inv.filter((i) => !['draft', 'void'].includes(i.status));
  const open = inv.filter((i) => ['sent', 'overdue'].includes(i.status)).sort((a, b) => String(a.due).localeCompare(String(b.due)));
  const sum = (rs: Row[], k: string) => rs.reduce((s, r) => s + (Number(r[k]) || 0), 0);
  const outstanding = sum(open, 'balance');
  const overdue = sum(open.filter((i) => i.status === 'overdue'), 'balance');
  const invoiced = sum(issued, 'total');
  const spent = sum(exp, 'amount');
  const byCat = Object.entries(exp.reduce((m: Record<string, number>, e) => ((m[e.category] = (m[e.category] || 0) + (Number(e.amount) || 0)), m), {})).sort((a, b) => b[1] - a[1]);
  const settle = async (i: Row) => {
    setBusy(String(i.id));
    try { await api(`/e/invoices/${i.id}`, { method: 'PUT', body: { status: 'paid', paid: i.total, balance: 0 } }); await load(); } finally { setBusy(''); }
  };
  const fmt = (d: string) => (d ? new Intl.DateTimeFormat(ar ? 'ar-EG' : 'en-GB', { day: '2-digit', month: 'short' }).format(new Date(d)) : '');
  const pct = outstanding ? Math.round((overdue / outstanding) * 100) : 0;
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section className="grid gap-6 border-b pb-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">{ar ? 'الرصيد المستحق' : 'Balance outstanding'}</p>
          <h1 className="num mt-2 text-4xl font-medium tracking-tight sm:text-5xl" dir="ltr">{money(outstanding)}</h1>
          <p className="mt-3 text-sm text-muted-foreground">{ar ? `${open.length} فواتير مفتوحة، منها ${money(overdue)} متأخرة` : `${open.length} open invoices, ${money(overdue)} of it overdue`}</p>
          <div className="mt-4 flex h-2 max-w-md overflow-hidden rounded-sm bg-muted" aria-hidden><div className="h-2" style={{ width: `${100 - pct}%`, background: 'var(--primary)' }} /><div className="h-2" style={{ width: `${pct}%`, background: 'var(--danger)' }} /></div>
        </div>
        <dl className="grid grid-cols-1 content-start gap-y-4">
          {[[ar ? 'المفوتر' : 'Invoiced', invoiced], [ar ? 'المصروفات' : 'Expenses', spent], [ar ? 'الفرق' : 'Net', invoiced - spent]].map(([k, v]) => (
            <div key={k as string} className="flex items-baseline justify-between gap-3 border-b border-dotted pb-1"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="num text-lg" dir="ltr">{money(v as number)}</dd></div>))}
        </dl>
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">{ar ? 'فواتير مفتوحة' : 'Open invoices'}</h2>
        <div className="divide-y rounded-lg border bg-card">
          {open.length === 0 && <p className="p-4 text-sm text-muted-foreground">{ar ? 'لا توجد فواتير مفتوحة.' : 'Nothing open. Everything is settled.'}</p>}
          {open.map((i) => (
            <div key={i.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
              <span className="num w-24 text-sm">{i.number}</span>
              <span className="min-w-0 flex-1 truncate">{name.get(i.customer_id) ?? '-'}</span>
              <span className={cn('text-xs', i.status === 'overdue' ? 'font-semibold text-danger' : 'text-muted-foreground')}>{i.status === 'overdue' ? (ar ? 'متأخرة · ' : 'Overdue · ') : (ar ? 'تستحق ' : 'Due ')}{fmt(i.due)}</span>
              <span className="num w-32 text-end" dir="ltr">{money(Number(i.balance))}</span>
              {canWrite && <button disabled={busy === String(i.id)} onClick={() => settle(i)} className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md border px-2.5 text-xs font-medium hover:bg-muted disabled:opacity-50"><Check size={14} />{ar ? 'تسجيل السداد' : 'Mark paid'}</button>}
            </div>))}
        </div>
      </section>
      <section>
        <h2 className="mb-3 text-lg font-semibold">{ar ? 'المصروفات حسب النوع' : 'Expenses by category'}</h2>
        <ul className="rounded-lg border bg-card px-4 py-2">
          {byCat.map(([k, v]) => (
            <li key={k} className="flex items-baseline gap-2 py-1.5 text-sm"><span>{CAT[k]?.[ar ? 1 : 0] ?? k}</span><span className="flex-1 border-b border-dotted" /><span className="num" dir="ltr">{money(v)}</span></li>))}
        </ul>
      </section>
    </div>
  );
}
