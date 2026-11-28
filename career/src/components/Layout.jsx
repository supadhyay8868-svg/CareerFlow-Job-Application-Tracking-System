import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Briefcase, KanbanSquare, CalendarDays, BarChart3, Settings, Menu, Moon, Sun, Plus, Compass } from 'lucide-react';
import { useApp } from '../context/ApplicationContext';
import { CLOSED, daysUntil } from '../utils';
import ApplicationForm from './ApplicationForm';
import { Modal, DetailModal, ConfirmDelete, Toasts } from './ui';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/applications', label: 'Applications', icon: Briefcase },
  { to: '/kanban', label: 'Kanban board', icon: KanbanSquare },
  { to: '/calendar', label: 'Calendar', icon: CalendarDays },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { settings, toggleTheme, openForm, modal, closeModal, apps, openDetail } = useApp();
  const due = settings.reminders ? apps.filter((a) => a.deadline && !CLOSED.includes(a.status) && daysUntil(a.deadline) >= 0 && daysUntil(a.deadline) <= 3) : [];
  const { pathname } = useLocation();
  const title = NAV.find((n) => n.to === pathname)?.label || 'CareerFlow';
  const initials = settings.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-[#080e1a] dark:text-slate-200">
      {open && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-white/5 bg-[#0b1220] p-5 transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center gap-2.5 px-2 text-white">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600"><Compass size={20} /></div>
          <span className="text-lg font-extrabold tracking-tight">CareerFlow</span>
        </div>
        <nav className="flex flex-1 flex-col gap-1">
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-500/30 text-sm font-bold text-indigo-200">{initials}</div>
          <div className="min-w-0 text-sm"><p className="truncate font-semibold text-white">{settings.name}</p><p className="truncate text-xs text-slate-400">{settings.role}</p></div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200 bg-slate-50/80 px-4 py-3 backdrop-blur dark:border-white/10 dark:bg-[#080e1a]/80 sm:px-6">
          <button className="btn-ghost px-2.5 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu size={18} /></button>
          <h2 className="flex-1 text-base font-bold">{title}</h2>
          <button className="btn-ghost px-2.5" onClick={toggleTheme} aria-label="Toggle theme">{settings.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <button className="btn-primary" onClick={() => openForm()}><Plus size={16} /><span className="hidden sm:inline">Add application</span></button>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-6">
          {due.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm">
              <b className="text-amber-700 dark:text-amber-300">Deadlines in the next 3 days:</b>
              {due.map((a) => <button key={a.id} className="font-semibold underline-offset-2 hover:underline" onClick={() => openDetail(a)}>{a.company} ({daysUntil(a.deadline) === 0 ? 'today' : `${daysUntil(a.deadline)}d`})</button>)}
            </div>
          )}
          <Outlet />
        </main>
      </div>

      {modal?.type === 'form' && <Modal title={modal.app ? 'Edit application' : 'New application'} onClose={closeModal} wide><ApplicationForm app={modal.app} /></Modal>}
      {modal?.type === 'detail' && <DetailModal app={modal.app} />}
      {modal?.type === 'delete' && <ConfirmDelete app={modal.app} />}
      <Toasts />
    </div>
  );
}