import { createContext, useContext, useState } from 'react';
import { STATUSES, TYPES, iso } from '../utils';
import { useApp } from '../context/ApplicationContext';

const BLANK = { company: '', title: '', logo: '', location: '', type: 'Remote', salary: '', date: iso(), deadline: '', interviewDate: '', description: '', url: '', status: 'Applied' };
const isUrl = (v) => { try { const u = new URL(v); return u.protocol === 'http:' || u.protocol === 'https:'; } catch { return false; } };

const ErrCtx = createContext({});
function Field({ k, label, children, span }) {
  const err = useContext(ErrCtx);
  return (
    <div className={span ? 'sm:col-span-2' : ''}>
      <label className="label" htmlFor={k}>{label}</label>
      {children}
      {err[k] && <p className="mt-1 text-xs text-red-500">{err[k]}</p>}
    </div>
  );
}

export default function ApplicationForm({ app }) {
  const { addApp, updateApp, closeModal, toast } = useApp();
  const [f, setF] = useState(app || BLANK);
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!f.company.trim()) e.company = 'Enter the company name';
    if (!f.title.trim()) e.title = 'Enter the job title';
    if (!f.date) e.date = 'Choose the application date';
    if (f.url && !isUrl(f.url)) e.url = 'Enter a full link starting with https://';
    if (f.logo && !isUrl(f.logo)) e.logo = 'Enter a full image link starting with https://';
    if (f.deadline && f.date && f.deadline < f.date) e.deadline = 'Deadline can’t be before the application date';
    return e;
  };

  const submit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErr(e);
    if (Object.keys(e).length) return toast('Fix the highlighted fields to continue', 'error');
    const clean = { ...f, company: f.company.trim(), title: f.title.trim() };
    app ? updateApp(clean) : addApp(clean);
    closeModal();
  };

  const inp = (k, type = 'text', ph = '') => <input id={k} type={type} className={`input ${err[k] ? 'border-red-500' : ''}`} value={f[k]} onChange={set(k)} placeholder={ph} />;

  return (
    <ErrCtx.Provider value={err}>
    <form onSubmit={submit} noValidate className="grid gap-4 sm:grid-cols-2">
      <Field k="company" label="Company name *">{inp('company', 'text', 'Stripe')}</Field>
      <Field k="title" label="Job title *">{inp('title', 'text', 'Frontend Engineer')}</Field>
      <Field k="location" label="Location">{inp('location', 'text', 'Remote, US')}</Field>
      <Field k="type" label="Job type">
        <select id="type" className="input" value={f.type} onChange={set('type')}>{TYPES.map((t) => <option key={t}>{t}</option>)}</select>
      </Field>
      <Field k="salary" label="Salary range">{inp('salary', 'text', '$120k – $150k')}</Field>
      <Field k="status" label="Status">
        <select id="status" className="input" value={f.status} onChange={set('status')}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      </Field>
      <Field k="date" label="Application date *">{inp('date', 'date')}</Field>
      <Field k="deadline" label="Deadline">{inp('deadline', 'date')}</Field>
      <Field k="interviewDate" label="Interview date">{inp('interviewDate', 'date')}</Field>
      <Field k="logo" label="Company logo link (optional)">{inp('logo', 'url', 'https://…/logo.png')}</Field>
      <Field k="url" label="Job posting link" span>{inp('url', 'url', 'https://company.com/careers/123')}</Field>
      <Field k="description" label="Job description" span>
        <textarea id="description" rows={4} className="input resize-y" value={f.description} onChange={set('description')} placeholder="Paste the role summary or your notes" />
      </Field>
      <div className="mt-2 flex justify-end gap-2 sm:col-span-2">
        <button type="button" className="btn-ghost" onClick={closeModal}>Cancel</button>
        <button type="submit" className="btn-primary">{app ? 'Save changes' : 'Add application'}</button>
      </div>
    </form>
    </ErrCtx.Provider>
  );
}