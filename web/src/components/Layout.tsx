import { type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Moon, Sun, LogOut, BarChart3, Users, FileText } from 'lucide-react';
import { config } from '../../app.config.ts';
import type { Entity } from '../../shared/types.ts';
import { useI18n } from '../lib/i18n.tsx';
import { useTheme } from '../lib/theme.tsx';
import { useAuth } from '../lib/auth.tsx';
import { icons } from '../lib/icons.ts';
import { Button } from './ui/index.tsx';
import { cn } from '../lib/utils.ts';
import { api } from '../lib/api.ts';

export function Layout({ children, entities, sample }: { children: ReactNode; entities: Entity[]; sample: boolean }) {
  const { t, l, lang, setLang } = useI18n();
  const { mode, toggle } = useTheme();
  const { user, logout } = useAuth();
  const items: { to: string; label: string; icon: any }[] = [];
  for (const n of config.nav) {
    if (n.page === 'dashboard') items.push({ to: '/', label: t('dashboard'), icon: LayoutDashboard });
    else if (n.page === 'reports' && config.reports.length && config.modules[n.module ?? 'reports'] !== false) items.push({ to: '/reports', label: t('reports'), icon: BarChart3 });
    else if (n.page === 'users' && user?.role === 'admin') items.push({ to: '/users', label: t('users'), icon: Users });
    else if (n.entity) { const e = entities.find((x) => x.key === n.entity); if (e) items.push({ to: '/' + e.key, label: l(e.label.plural), icon: icons[e.icon] || FileText }); }
  }
  return (
    <div className="flex h-full flex-col">
      {sample && (
        <div className="no-print flex items-center justify-between gap-2 bg-amber-400 px-4 py-1.5 text-center text-xs font-medium text-black sm:text-sm" role="status">
          <span className="flex-1">{t('sample')}</span>
          {user?.role === 'admin' && <button className="underline cursor-pointer" onClick={async () => { await api('/admin/reset-sample', { method: 'POST' }); location.reload(); }}>{t('resetSample')}</button>}
        </div>)}
      <div className="flex min-h-0 flex-1">
        <aside className="no-print hidden w-[4.75rem] shrink-0 flex-col items-center gap-1 bg-sidebar py-3 text-sidebar-foreground md:flex">
          <img src={config.brand.logoDark} alt={l(config.brand.name)} className="mb-3 h-9 w-9" />
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === '/'} className={({ isActive }) => cn('flex w-[3.9rem] flex-col items-center gap-1 rounded-md py-2 text-[10.5px] leading-tight', isActive ? 'bg-white/15 font-semibold text-white' : 'text-white/65 hover:bg-white/10 hover:text-white')}>
              <i.icon size={20} /><span className="max-w-full truncate px-0.5">{i.label}</span>
            </NavLink>))}
        </aside>
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="no-print flex h-12 shrink-0 items-center gap-2 border-b bg-card px-3 sm:px-6">
            <img src={config.brand.logo} alt="" className="h-7 w-7 md:hidden" />
            <span className="font-semibold tracking-tight" style={{ fontFamily: 'var(--font-serif)' }}>{l(config.brand.name)}</span>
            <div className="flex-1 truncate ps-2 text-xs text-muted-foreground sm:text-sm">{user?.name} · {config.roles.find((r) => r.key === user?.role)?.label[lang]}</div>
            {config.languages.enabled.length > 1 && <Button variant="outline" size="sm" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label={t('language')}>{lang === 'en' ? 'العربية' : 'English'}</Button>}
            <Button variant="ghost" size="icon" aria-label={t('theme')} onClick={toggle}>{mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</Button>
            <Button variant="ghost" size="icon" aria-label={t('signOut')} onClick={logout}><LogOut size={18} className="rtl:rotate-180" /></Button>
          </header>
          <main className="flex-1 overflow-y-auto p-3 sm:p-6">{children}</main>
          <nav className="no-print flex shrink-0 overflow-x-auto border-t bg-sidebar text-sidebar-foreground md:hidden">
            {items.map((i) => (<NavLink key={i.to} to={i.to} end={i.to === '/'} className={({ isActive }) => cn('flex min-w-[4.5rem] flex-1 flex-col items-center gap-0.5 px-1 py-2 text-[10.5px]', isActive ? 'bg-white/15 font-semibold text-white' : 'text-white/65')}><i.icon size={19} /><span className="max-w-full truncate">{i.label}</span></NavLink>))}
          </nav>
        </div>
      </div>
    </div>
  );
}
