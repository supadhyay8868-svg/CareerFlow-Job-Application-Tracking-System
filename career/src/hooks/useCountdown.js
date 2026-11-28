import { daysUntil } from '../utils';

// Friendly label + tone for a date relative to today.
export default function useCountdown(date) {
  if (!date) return null;
  const d = daysUntil(date);
  if (d < 0) return { label: `${-d}d overdue`, tone: 'text-red-600 bg-red-500/10' };
  if (d === 0) return { label: 'Today', tone: 'text-amber-600 bg-amber-500/10' };
  if (d <= 7) return { label: `In ${d}d`, tone: 'text-amber-600 bg-amber-500/10' };
  return { label: `In ${d}d`, tone: 'text-slate-500 bg-slate-500/10' };
}