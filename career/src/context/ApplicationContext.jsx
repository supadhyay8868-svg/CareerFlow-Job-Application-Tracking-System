import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { SEED, uid } from '../utils';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const load = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full or blocked */ } };
const DEFAULT_SETTINGS = { name: 'Alex Morgan', email: 'alex@example.com', role: 'Frontend Developer', theme: 'light', reminders: true };

export function AppProvider({ children }) {
  const [apps, setApps] = useState(() => load('cf_apps', SEED));
  const [settings, setSettings] = useState(() => ({ ...DEFAULT_SETTINGS, ...load('cf_settings', {}) }));
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  useEffect(() => save('cf_apps', apps), [apps]);
  useEffect(() => save('cf_settings', settings), [settings]);
  useEffect(() => { document.documentElement.classList.toggle('dark', settings.theme === 'dark'); }, [settings.theme]);

  const toast = useCallback((message, type = 'success') => {
    const id = uid();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const value = useMemo(() => ({
    apps, settings, toasts, modal, toast,
    addApp: (a) => { setApps((p) => [{ ...a, id: uid() }, ...p]); toast(`${a.company} application added`); },
    updateApp: (a) => { setApps((p) => p.map((x) => (x.id === a.id ? a : x))); toast(`${a.company} application updated`); },
    removeApp: (a) => { setApps((p) => p.filter((x) => x.id !== a.id)); toast(`${a.company} application deleted`); },
    moveApp: (id, status) => {
      const cur = apps.find((x) => x.id === id);
      if (!cur || cur.status === status) return;
      setApps((p) => p.map((x) => (x.id === id ? { ...x, status } : x)));
      toast(`${cur.company} moved to ${status}`);
    },
    resetDemo: () => { setApps(SEED.map((s) => ({ ...s, id: uid() }))); toast('Demo data restored'); },
    clearAll: () => { setApps([]); toast('All applications cleared'); },
    updateSettings: (s) => setSettings((p) => ({ ...p, ...s })),
    toggleTheme: () => setSettings((p) => ({ ...p, theme: p.theme === 'dark' ? 'light' : 'dark' })),
    openForm: (app = null) => setModal({ type: 'form', app }),
    openDetail: (app) => setModal({ type: 'detail', app }),
    askDelete: (app) => setModal({ type: 'delete', app }),
    closeModal: () => setModal(null),
  }), [apps, settings, toasts, modal, toast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}