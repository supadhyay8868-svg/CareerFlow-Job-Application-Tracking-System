import { useMemo, useState } from 'react';
import { Plus, Pencil, Trash2, MapPin } from 'lucide-react';
import { useApp } from '../context/ApplicationContext';
import { PageHeader, SearchBar, EmptyState, StatusBadge, Avatar, DeadlineChip } from '../components/ui';
import { STATUSES, fmt } from '../utils';

export default function Applications() {
  const { apps, openForm, openDetail, askDelete } = useApp();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState('All');
  const [sort, setSort] = useState('desc');

  const list = useMemo(() => apps
    .filter((a) => (status === 'All' || a.status === status) && `${a.company} ${a.title}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => (sort === 'desc' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date))), [apps, q, status, sort]);

  return (
    <>
      <PageHeader title="Applications" subtitle={`${list.length} of ${apps.length} applications`}>
        <button className="btn-primary" onClick={() => openForm()}><Plus size={16} /> Add application</button>
      </PageHeader>
      {apps.length === 0 ? <EmptyState title="No applications yet" text="Track every role you apply for in one place. Add your first application to get started." action /> : (
        <>
          <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
            <SearchBar value={q} onChange={setQ} />
            <select className="input sm:w-44" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
              <option>All</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}
            </select>
            <select className="input sm:w-44" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by date">
              <option value="desc">Newest first</option><option value="asc">Oldest first</option>
            </select>
          </div>
          {list.length === 0 ? <div className="card p-10 text-center text-sm text-slate-500 dark:text-slate-400">No applications match your search. Try a different name or clear the status filter.</div> : (
            <div className="card divide-y divide-slate-100 dark:divide-white/5">
              {list.map((a) => (
                <div key={a.id} className="flex flex-wrap items-center gap-3 p-4 transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03] sm:flex-nowrap">
                  <button className="flex min-w-0 flex-1 items-center gap-3 text-left" onClick={() => openDetail(a)}>
                    <Avatar app={a} />
                    <div className="min-w-0">
                      <p className="truncate font-semibold">{a.title}</p>
                      <p className="truncate text-sm text-slate-500 dark:text-slate-400">{a.company}{a.location && <> · <MapPin size={12} className="inline -mt-0.5" /> {a.location}</>}</p>
                    </div>
                  </button>
                  <div className="hidden w-32 text-sm text-slate-500 md:block">{a.type}</div>
                  <div className="hidden w-36 text-sm text-slate-500 lg:block">{a.salary || '—'}</div>
                  <div className="w-28 text-sm text-slate-500">{fmt(a.date)}</div>
                  <div className="flex w-36 flex-col items-start gap-1"><StatusBadge status={a.status} /><DeadlineChip app={a} /></div>
                  <div className="ml-auto flex gap-1">
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-indigo-500 dark:hover:bg-white/5" onClick={() => openForm(a)} aria-label={`Edit ${a.company}`}><Pencil size={16} /></button>
                    <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-red-500 dark:hover:bg-white/5" onClick={() => askDelete(a)} aria-label={`Delete ${a.company}`}><Trash2 size={16} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}