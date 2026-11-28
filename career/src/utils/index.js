export const STATUSES = ['Applied', 'Interview', 'Assessment', 'Offer', 'Rejected', 'Withdrawn'];
export const TYPES = ['Remote', 'On-site', 'Hybrid'];
export const COLORS = { Applied: '#3b82f6', Interview: '#8b5cf6', Assessment: '#f59e0b', Offer: '#10b981', Rejected: '#ef4444', Withdrawn: '#64748b' };
export const CLOSED = ['Offer', 'Rejected', 'Withdrawn'];

export const uid = () => Math.random().toString(36).slice(2, 10);
export const iso = (n = 0) => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const fmt = (s) => (s ? new Date(s + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—');
export const daysUntil = (s) => Math.round((new Date(s + 'T00:00:00') - new Date().setHours(0, 0, 0, 0)) / 864e5);

export const monthly = (apps, n = 6) => {
  const now = new Date();
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (n - 1 - i), 1);
    const count = apps.filter((a) => { const [y, m] = a.date.split('-'); return +y === d.getFullYear() && +m - 1 === d.getMonth(); }).length;
    return { month: d.toLocaleDateString('en-US', { month: 'short' }), count };
  });
};

const mk = (company, title, location, type, salary, off, status, extra = {}) => ({
  id: uid(), company, title, logo: '', location, type, salary, date: iso(off), deadline: '', interviewDate: '',
  description: `${title} role at ${company}. Work with a cross-functional team to ship user-facing features.`,
  url: '', status, ...extra,
});
export const SEED = [
  mk('Stripe', 'Frontend Engineer', 'Remote, US', 'Remote', '$120k – $150k', -3, 'Interview', { interviewDate: iso(3), url: 'https://stripe.com/jobs' }),
  mk('Vercel', 'UI Engineer', 'San Francisco, CA', 'Hybrid', '$130k – $160k', -6, 'Assessment', { deadline: iso(4) }),
  mk('Notion', 'Product Engineer', 'New York, NY', 'On-site', '$125k – $155k', -12, 'Applied', { deadline: iso(9) }),
  mk('Razorpay', 'React Developer', 'Bengaluru, IN', 'Hybrid', '₹18L – ₹24L', -20, 'Offer'),
  mk('Atlassian', 'Software Engineer I', 'Sydney, AU', 'Hybrid', 'A$110k – A$130k', -34, 'Rejected'),
  mk('Figma', 'Frontend Developer', 'Remote, EU', 'Remote', '€85k – €105k', -48, 'Interview', { interviewDate: iso(8) }),
  mk('Zomato', 'SDE – Web', 'Gurugram, IN', 'On-site', '₹14L – ₹20L', -63, 'Withdrawn'),
  mk('Linear', 'Design Engineer', 'Remote', 'Remote', '$110k – $140k', -80, 'Rejected'),
  mk('Shopify', 'Frontend Developer', 'Toronto, CA', 'Remote', 'C$100k – C$125k', -1, 'Applied', { deadline: iso(2) }),
];