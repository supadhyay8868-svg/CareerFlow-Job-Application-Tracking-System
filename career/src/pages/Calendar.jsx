import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useApp } from '../context/ApplicationContext';
import { PageHeader, Avatar } from '../components/ui';
import { iso, fmt, CLOSED } from '../utils';

const pad = (n) => String(n).padStart(2, '0');

export default function Calendar() {
  const { apps, openDetail } = useApp();
  const [cur, setCur] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [sel, setSel] = useState(iso());

  const events = useMemo(() => {
    const m = {};
    const push = (d, e) => { if (d) (m[d] ||= []).push(e); };
    apps.forEach((a) => {
      push(a.interviewDate, { app: a, kind: 'Interview', dot: 'bg-violet-500' });
      if (!CLOSED.includes(a.status)) push(a.deadline, { app: a, kind: 'Deadline', dot: 'bg-amber-500' });
    });
    return m;
  }, [apps]);

  const y = cur.getFullYear(), mo = cur.getMonth();
  const lead = new Date(y, mo, 1).getDay();
  const total = new Date(y, mo + 1, 0).getDate();
  const cells = [...Array(lead).fill(null), ...Array.from({ length: total }, (_, i) => `${y}-${pad(mo + 1)}-${pad(i + 1)}`)];
  const shift = (n) => setCur(new Date(y, mo + n, 1));
  const today = iso();

  return (
    <>
      <PageHeader title="Calendar" subtitle="Interviews and application deadlines at a glance." />
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="card p-4 sm:p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-bold">{cur.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</h3>
            <div className="flex gap-1">
              <button className="btn-ghost px-2.5" onClick={() => shift(-1)} aria-label="Previous month"><ChevronLeft size={16} /></button>
              <button className="btn-ghost" onClick={() => { const d = new Date(); setCur(new Date(d.getFullYear(), d.getMonth(), 1)); setSel(today); }}>Today</button>
              <button className="btn-ghost px-2.5" onClick={() => shift(1)} aria-label="Next month"><ChevronRight size={16} /></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-400">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => <div key={d} className="py-2">{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {cells.map((d, i) => d ? (
              <button key={d} onClick={() => setSel(d)}
                className={`flex aspect-square flex-col items-center justify-center gap-1 rounded-xl text-sm font-semibold transition-colors ${sel === d ? 'bg-indigo-600 text-white' : d === today ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' : 'hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                {+d.slice(8)}
                <span className="flex h-1.5 gap-0.5">{(events[d] || []).slice(0, 3).map((e, j) => <i key={j} className={`h-1.5 w-1.5 rounded-full ${sel === d ? 'bg-white' : e.dot}`} />)}</span>
              </button>
            ) : <div key={i} />)}
          </div>
          <div className="mt-4 flex gap-4 text-xs text-slate-500"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-violet-500" />Interview</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-amber-500" />Deadline</span></div>
        </div>
        <div className="card h-fit p-5">
          <h3 className="mb-3 font-bold">{fmt(sel)}</h3>
          {(events[sel] || []).length === 0 ? <p className="text-sm text-slate-500 dark:text-slate-400">Nothing scheduled for this day.</p> : (
            <div className="grid gap-2">
              {events[sel].map((e, i) => (
                <button key={i} onClick={() => openDetail(e.app)} className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-left hover:bg-slate-50 dark:border-white/10 dark:hover:bg-white/5">
                  <Avatar app={e.app} size={32} />
                  <div className="min-w-0"><p className="truncate text-sm font-semibold">{e.app.company}</p><p className="flex items-center gap-1.5 text-xs text-slate-500"><i className={`h-1.5 w-1.5 rounded-full ${e.dot}`} />{e.kind} · {e.app.title}</p></div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}