import { useState } from 'react';
import { Sun, Moon, Download, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../context/ApplicationContext';
import { PageHeader } from '../components/ui';

export default function Settings() {
  const { settings, updateSettings, apps, resetDemo, clearAll, toast } = useApp();
  const [p, setP] = useState({ name: settings.name, email: settings.email, role: settings.role });
  const [err, setErr] = useState({});

  const saveProfile = (e) => {
    e.preventDefault();
    const x = {};
    if (!p.name.trim()) x.name = 'Enter your name';
    if (!/^\S+@\S+\.\S+$/.test(p.email)) x.email = 'Enter a valid email address';
    setErr(x);
    if (Object.keys(x).length) return toast('Fix the highlighted fields to continue', 'error');
    updateSettings({ name: p.name.trim(), email: p.email.trim(), role: p.role.trim() });
    toast('Profile saved');
  };

  const exportData = () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(apps, null, 2)], { type: 'application/json' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'careerflow-applications.json' });
    a.click(); URL.revokeObjectURL(url); toast('Applications exported');
  };

  return (
    <>
      <PageHeader title="Settings" subtitle="Manage your profile, appearance and data." />
      <div className="grid max-w-2xl gap-6">
        <form onSubmit={saveProfile} noValidate className="card grid gap-4 p-6 sm:grid-cols-2">
          <h3 className="font-bold sm:col-span-2">Profile</h3>
          {[['name', 'Full name'], ['email', 'Email'], ['role', 'Target role']].map(([k, l]) => (
            <div key={k} className={k === 'role' ? 'sm:col-span-2' : ''}>
              <label className="label" htmlFor={k}>{l}</label>
              <input id={k} className={`input ${err[k] ? 'border-red-500' : ''}`} value={p[k]} onChange={(e) => setP({ ...p, [k]: e.target.value })} />
              {err[k] && <p className="mt-1 text-xs text-red-500">{err[k]}</p>}
            </div>
          ))}
          <div className="sm:col-span-2"><button className="btn-primary">Save profile</button></div>
        </form>

        <div className="card p-6">
          <h3 className="mb-4 font-bold">Preferences</h3>
          <p className="label">Theme</p>
          <div className="mb-5 flex gap-2">
            {[['light', Sun, 'Light'], ['dark', Moon, 'Dark']].map(([v, Icon, l]) => (
              <button key={v} onClick={() => updateSettings({ theme: v })} className={`btn flex-1 border ${settings.theme === v ? 'border-indigo-500 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300' : 'border-slate-200 dark:border-white/10'}`}><Icon size={16} /> {l}</button>
            ))}
          </div>
          <label className="flex cursor-pointer items-center justify-between gap-4 text-sm">
            <span><b className="block">Highlight upcoming deadlines</b><span className="text-slate-500 dark:text-slate-400">Show a reminder banner for deadlines in the next 3 days.</span></span>
            <input type="checkbox" className="h-5 w-5 accent-indigo-600" checked={settings.reminders} onChange={(e) => updateSettings({ reminders: e.target.checked })} />
          </label>
        </div>

        <div className="card p-6">
          <h3 className="mb-1 font-bold">Your data</h3>
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">Everything is stored in this browser only.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn-ghost" onClick={exportData}><Download size={16} /> Export JSON</button>
            <button className="btn-ghost" onClick={() => window.confirm('Replace your applications with the demo data?') && resetDemo()}><RotateCcw size={16} /> Restore demo data</button>
            <button className="btn-danger" onClick={() => window.confirm('Delete every application? This can’t be undone.') && clearAll()}><Trash2 size={16} /> Clear all</button>
          </div>
        </div>
      </div>
    </>
  );
}