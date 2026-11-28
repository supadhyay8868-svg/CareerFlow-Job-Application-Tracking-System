import { useApp } from '../context/ApplicationContext';
import { PageHeader, EmptyState } from '../components/ui';
import { ActivityChart, StatusChart, TypeChart } from '../components/Charts/Charts';

export default function Analytics() {
  const { apps } = useApp();
  if (!apps.length) return <><PageHeader title="Analytics" subtitle="Insights from your job search." /><EmptyState title="No data to analyze" text="Add a few applications and your insights will appear here." action /></>;

  const total = apps.length;
  const pct = (n) => `${Math.round((n / total) * 100)}%`;
  const count = (...s) => apps.filter((a) => s.includes(a.status)).length;
  const loc = {};
  apps.forEach((a) => { const k = a.location?.split(',').pop().trim(); if (k) loc[k] = (loc[k] || 0) + 1; });
  const top = Object.entries(loc).sort((a, b) => b[1] - a[1])[0];
  const remote = apps.filter((a) => a.type === 'Remote').length;

  const insights = [
    { label: 'Response rate', value: pct(total - count('Applied')), note: 'Applications that moved past “Applied”' },
    { label: 'Interview rate', value: pct(count('Interview', 'Assessment', 'Offer')), note: 'Reached interview, assessment or offer' },
    { label: 'Offer rate', value: pct(count('Offer')), note: `${count('Offer')} offer(s) from ${total} applications` },
    { label: 'Rejection rate', value: pct(count('Rejected')), note: `${count('Rejected')} rejection(s) so far` },
    { label: 'Remote roles', value: pct(remote), note: `${remote} of ${total} are remote` },
    { label: 'Top location', value: top ? top[0] : '—', note: top ? `${top[1]} application(s)` : 'Add locations to see this' },
  ];

  return (
    <>
      <PageHeader title="Analytics" subtitle="Insights calculated from your applications." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {insights.map((i) => (
          <div key={i.label} className="card p-5">
            <p className="text-sm text-slate-500 dark:text-slate-400">{i.label}</p>
            <p className="mt-1 text-3xl font-extrabold tracking-tight">{i.value}</p>
            <p className="mt-1 text-xs text-slate-500">{i.note}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card p-5"><h3 className="mb-4 font-bold">Applications per month</h3><ActivityChart apps={apps} /></div>
        <div className="card p-5"><h3 className="mb-4 font-bold">Outcome breakdown</h3><StatusChart apps={apps} /></div>
        <div className="card p-5 lg:col-span-2"><h3 className="mb-4 font-bold">By job type</h3><TypeChart apps={apps} /></div>
      </div>
    </>
  );
}