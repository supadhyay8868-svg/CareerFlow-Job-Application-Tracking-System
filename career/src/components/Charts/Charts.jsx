import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { COLORS, STATUSES, TYPES, monthly } from '../../utils';

const tick = { fill: '#94a3b8', fontSize: 12 };

export function ActivityChart({ apps }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={monthly(apps)} margin={{ left: -20, right: 8, top: 8 }}>
        <defs><linearGradient id="act" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6366f1" stopOpacity={0.25} /><stop offset="100%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} vertical={false} />
        <XAxis dataKey="month" tick={tick} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={tick} axisLine={false} tickLine={false} />
        <Tooltip formatter={(v) => [v, 'Applications']} />
        <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2.5} fill="url(#act)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function StatusChart({ apps }) {
  const data = STATUSES.map((s) => ({ name: s, value: apps.filter((a) => a.status === s).length })).filter((d) => d.value);
  return (
    <div>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" innerRadius={55} outerRadius={85} paddingAngle={2} stroke="none">
            {data.map((d) => <Cell key={d.name} fill={COLORS[d.name]} />)}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {data.map((d) => <span key={d.name} className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400"><i className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[d.name] }} />{d.name} ({d.value})</span>)}
      </div>
    </div>
  );
}

export function TypeChart({ apps }) {
  const data = TYPES.map((t) => ({ name: t, count: apps.filter((a) => a.type === t).length }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ left: -20, right: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#94a3b8" strokeOpacity={0.2} vertical={false} />
        <XAxis dataKey="name" tick={tick} axisLine={false} tickLine={false} />
        <YAxis allowDecimals={false} tick={tick} axisLine={false} tickLine={false} />
        <Tooltip cursor={{ fill: 'rgba(148,163,184,.1)' }} formatter={(v) => [v, 'Applications']} />
        <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} maxBarSize={56} />
      </BarChart>
    </ResponsiveContainer>
  );
}