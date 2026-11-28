import { useEffect, useState } from 'react';
import { Search, X, MapPin, Wallet, CalendarDays, ExternalLink, Pencil, Trash2, CheckCircle2, AlertCircle, Inbox, Plus } from 'lucide-react';
import { COLORS, CLOSED, fmt } from '../utils';
import useCountdown from '../hooks/useCountdown';
import { useApp } from '../context/ApplicationContext';

export function StatusBadge({ status }) {
  const c = COLORS[status];
  return <span className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ color: c, backgroundColor: c + '1f' }}>{status}</span>;
}

export function Avatar({ app, size = 40 }) {
  const [bad, setBad] = useState(false);
  const style = { width: size, height: size };
  if (app.logo && !bad) return <img src={app.logo} alt="" onError={() => setBad(true)} style={style} className="shrink-0 rounded-xl border border-slate-200 bg-white object-cover dark:border-white/10" />;
  return <div style={style} className="grid shrink-0 place-items-center rounded-xl bg-indigo-500/10 font-bold text-indigo-600 dark:text-indigo-300">{app.company.charAt(0).toUpperCase()}</div>;
}

export function StatsCard({ label, value, icon: Icon, color }) {
  return (
    <div className="card flex items-center gap-4 p-5">
      <div className="grid h-11 w-11 place-items-center rounded-xl" style={{ backgroundColor: color + '1f', color }}><Icon size={20} /></div>
      <div>
        <p className="text-2xl font-extrabold tracking-tight">{value}</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      </div>
    </div>
  );
}

export function SearchBar({ value, onChange, placeholder = 'Search company or job title' }) {
  return (
    <div className="relative">
      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input className="input pl-9" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label="Search applications" />
    </div>
  );
}

export function PageHeader({ title, subtitle, children }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">{title}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export function EmptyState({ title, text, action }) {
  const { openForm } = useApp();
  return (
    <div className="card flex flex-col items-center px-6 py-14 text-center">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-indigo-500/10 text-indigo-500"><Inbox size={26} /></div>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">{text}</p>
      {action && <button className="btn-primary mt-5" onClick={() => openForm()}><Plus size={16} /> Add application</button>}
    </div>
  );
}

export function DeadlineChip({ app }) {
  const c = useCountdown(CLOSED.includes(app.status) ? '' : app.deadline);
  if (!c) return null;
  return <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${c.tone}`}>Due {c.label.toLowerCase()}</span>;
}

export function ApplicationCard({ app, ...rest }) {
  const { openDetail } = useApp();
  return (
    <div {...rest} onClick={() => openDetail(app)} className="card cursor-pointer p-4 transition-shadow hover:shadow-md">
      <div className="flex items-start gap-3">
        <Avatar app={app} size={36} />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{app.title}</p>
          <p className="truncate text-sm text-slate-500 dark:text-slate-400">{app.company}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>{fmt(app.date)}</span>
        <DeadlineChip app={app} />
      </div>
    </div>
  );
}

export function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const h = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/60 p-4 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`card max-h-[90vh] w-full overflow-y-auto p-6 ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function DetailModal({ app }) {
  const { closeModal, openForm, askDelete } = useApp();
  const Row = ({ icon: Icon, children }) => children ? <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300"><Icon size={15} className="text-slate-400" />{children}</div> : null;
  return (
    <Modal title="Application details" onClose={closeModal} wide>
      <div className="flex items-start gap-4">
        <Avatar app={app} size={52} />
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-extrabold">{app.title}</h3>
          <p className="text-slate-500 dark:text-slate-400">{app.company}</p>
        </div>
        <StatusBadge status={app.status} />
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        <Row icon={MapPin}>{app.location && `${app.location} · ${app.type}`}</Row>
        <Row icon={Wallet}>{app.salary}</Row>
        <Row icon={CalendarDays}>Applied {fmt(app.date)}</Row>
        <Row icon={CalendarDays}>{app.deadline && `Deadline ${fmt(app.deadline)}`}</Row>
        <Row icon={CalendarDays}>{app.interviewDate && `Interview ${fmt(app.interviewDate)}`}</Row>
        <Row icon={ExternalLink}>{app.url && <a className="text-indigo-500 hover:underline" href={app.url} target="_blank" rel="noreferrer">Job posting</a>}</Row>
      </div>
      <div className="mt-5">
        <p className="label">Job description</p>
        <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-600 dark:text-slate-300">{app.description || 'No description added.'}</p>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn-ghost" onClick={() => askDelete(app)}><Trash2 size={16} /> Delete</button>
        <button className="btn-primary" onClick={() => openForm(app)}><Pencil size={16} /> Edit</button>
      </div>
    </Modal>
  );
}

export function ConfirmDelete({ app }) {
  const { closeModal, removeApp } = useApp();
  return (
    <Modal title="Delete application?" onClose={closeModal}>
      <p className="text-sm text-slate-600 dark:text-slate-300">This permanently removes your application for <b>{app.title}</b> at <b>{app.company}</b>. You can't undo this.</p>
      <div className="mt-6 flex justify-end gap-2">
        <button className="btn-ghost" onClick={closeModal}>Keep application</button>
        <button className="btn-danger" onClick={() => { removeApp(app); closeModal(); }}>Delete application</button>
      </div>
    </Modal>
  );
}

export function Toasts() {
  const { toasts } = useApp();
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="card pointer-events-auto flex items-center gap-2 px-4 py-3 text-sm font-medium shadow-lg">
          {t.type === 'error' ? <AlertCircle size={18} className="text-red-500" /> : <CheckCircle2 size={18} className="text-emerald-500" />}
          {t.message}
        </div>
      ))}
    </div>
  );
}