import { useState } from 'react';
import { useApp } from '../context/ApplicationContext';
import { PageHeader, ApplicationCard, EmptyState } from '../components/ui';
import { STATUSES, COLORS } from '../utils';

export default function Kanban() {
  const { apps, moveApp } = useApp();
  const [over, setOver] = useState(null);

  if (!apps.length) return <><PageHeader title="Kanban board" subtitle="Drag cards to update their status." /><EmptyState title="Nothing to organize yet" text="Add an application and it will appear in its status column." action /></>;

  return (
    <>
      <PageHeader title="Kanban board" subtitle="Drag a card to another column to update its status." />
      <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6">
        {STATUSES.map((s) => {
          const items = apps.filter((a) => a.status === s);
          return (
            <section key={s}
              onDragOver={(e) => { e.preventDefault(); setOver(s); }}
              onDragLeave={() => setOver(null)}
              onDrop={(e) => { e.preventDefault(); setOver(null); moveApp(e.dataTransfer.getData('text/plain'), s); }}
              className={`w-72 shrink-0 rounded-2xl p-3 transition-colors ${over === s ? 'bg-indigo-500/10 ring-2 ring-indigo-500/40' : 'bg-slate-100 dark:bg-white/[0.03]'}`}>
              <h3 className="mb-3 flex items-center gap-2 px-1 text-sm font-bold">
                <i className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[s] }} /> {s}
                <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-xs text-slate-500 dark:bg-white/10">{items.length}</span>
              </h3>
              <div className="grid min-h-[80px] gap-3">
                {items.map((a) => (
                  <div key={a.id}>
                    <ApplicationCard app={a} draggable onDragStart={(e) => e.dataTransfer.setData('text/plain', a.id)} />
                    <select className="input mt-1 py-1 text-xs lg:hidden" value={a.status} onChange={(e) => moveApp(a.id, e.target.value)} aria-label={`Move ${a.company}`}>
                      {STATUSES.map((x) => <option key={x}>{x}</option>)}
                    </select>
                  </div>
                ))}
                {!items.length && <p className="px-1 py-4 text-center text-xs text-slate-400">Drop a card here</p>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}