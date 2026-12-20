import type { TypeDef } from './extract';
export interface Issue { field: string; level: 'error' | 'warn'; message: string; }
const DATE = /date|dob|birth|expiry|period_start|period_end/i;
const num = (v: any) => (typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v.replace(/[, ]/g, '')) : NaN);
const MONEY = ['subtotal', 'tax', 'total', 'opening_balance', 'closing_balance'];
const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(0.02, Math.abs(b) * 0.001);

/** Deterministic checks. All arithmetic is done here, in code, never by the model. */
export function validate(t: TypeDef, fields: Record<string, any>, conf: Record<string, number>, rows: any[], threshold: number) {
  const issues: Issue[] = [];
  for (const f of t.fields) {
    const v = fields[f];
    if (v === null || v === undefined || v === '') { issues.push({ field: f, level: 'error', message: 'Missing value' }); continue; }
    if (DATE.test(f)) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v)) || isNaN(Date.parse(String(v)))) issues.push({ field: f, level: 'error', message: 'Not a valid YYYY-MM-DD date' });
    }
    if (MONEY.includes(f) && isNaN(num(v))) issues.push({ field: f, level: 'error', message: 'Not a valid number' });
    if (/email/i.test(f) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v))) issues.push({ field: f, level: 'error', message: 'Not a valid email address' });
    if ((conf[f] ?? 1) < threshold) issues.push({ field: f, level: 'warn', message: `Low confidence (${Math.round((conf[f] ?? 0) * 100)}%)` });
  }
  if (rows.length && fields.subtotal != null) {
    const sum = rows.reduce((s, r) => s + (num(r.amount) || 0), 0);
    if (!isNaN(num(fields.subtotal)) && sum > 0 && !near(sum, num(fields.subtotal))) issues.push({ field: 'subtotal', level: 'error', message: `Line items add up to ${sum.toFixed(2)} but subtotal is ${num(fields.subtotal).toFixed(2)}` });
  }
  if (!isNaN(num(fields.subtotal)) && !isNaN(num(fields.tax)) && !isNaN(num(fields.total)) && !near(num(fields.subtotal) + num(fields.tax), num(fields.total)))
    issues.push({ field: 'total', level: 'error', message: `Subtotal + tax = ${(num(fields.subtotal) + num(fields.tax)).toFixed(2)} but total is ${num(fields.total).toFixed(2)}` });
  const vals = t.fields.map((f) => conf[f]).filter((c) => typeof c === 'number');
  const min = vals.length ? Math.min(...vals) : 0;
  return { issues, minConfidence: min, ok: !issues.some((i) => i.level === 'error') && min >= threshold };
}
