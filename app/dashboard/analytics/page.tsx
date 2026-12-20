import { getCtx } from '@/lib/dash';
import { PageTitle, Stat } from '@/components/dashui';
export default async function Analytics() {
  const { sb, used, limit } = await getCtx();
  const since = new Date(Date.now() - 13 * 864e5); since.setUTCHours(0, 0, 0, 0);
  const [{ data: docs }, { data: edits }] = await Promise.all([
    sb.from('documents').select('status,auto_approved,confidence,created_at,doc_type').limit(5000),
    sb.from('review_edits').select('field').limit(5000),
  ]);
  const all = docs ?? []; const days: Record<string, number> = {};
  for (let i = 0; i < 14; i++) days[new Date(since.getTime() + i * 864e5).toISOString().slice(5, 10)] = 0;
  all.forEach((d) => { const k = d.created_at.slice(5, 10); if (k in days) days[k]++; });
  const max = Math.max(1, ...Object.values(days));
  const by = (s: string) => all.filter((d) => d.status === s).length;
  const approved = all.filter((d) => d.status === 'approved'); const auto = approved.filter((d) => d.auto_approved).length;
  const conf = all.filter((d) => d.confidence != null); const avg = conf.length ? conf.reduce((s, d) => s + Number(d.confidence), 0) / conf.length : null;
  const fieldCount: Record<string, number> = {}; (edits ?? []).forEach((e) => (fieldCount[e.field] = (fieldCount[e.field] || 0) + 1));
  const topFields = Object.entries(fieldCount).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const typeCount: Record<string, number> = {}; all.forEach((d) => { const k = d.doc_type?.startsWith('custom:') ? 'custom' : d.doc_type ?? 'unclassified'; typeCount[k] = (typeCount[k] || 0) + 1; });
  const statuses: [string, string][] = [['approved', 'bg-mint'], ['needs_review', 'bg-amber-400'], ['failed', 'bg-red-500'], ['processing', 'bg-sky'], ['uploaded', 'bg-[#666]']];
  return (<><PageTitle title="Analytics" sub="Calculated from your own processing data." />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Stat label="Documents" value={all.length} /><Stat label="Automation rate" value={approved.length ? `${Math.round((auto / approved.length) * 100)}%` : '—'} hint="approved without edits" />
      <Stat label="Avg confidence" value={avg != null ? `${Math.round(avg * 100)}%` : '—'} /><Stat label="Credits used" value={`${used}/${limit}`} hint="this month" /></div>
    <div className="dash-card mt-6"><p className="eyebrow text-[#8a8f98]">Documents per day · last 14 days</p>
      <div className="mt-6 flex h-44 items-end gap-2">{Object.entries(days).map(([d, n]) => (<div key={d} className="flex flex-1 flex-col items-center justify-end gap-1"><span className="text-xs text-[#8a8f98]">{n || ''}</span><div className="w-full bg-sky" style={{ height: `${(n / max) * 100}%`, minHeight: n ? 4 : 1, opacity: n ? 1 : 0.25 }} /><span className="text-[10px] text-[#666]">{d.slice(3)}</span></div>))}</div></div>
    <div className="mt-6 grid gap-6 lg:grid-cols-3">
      <div className="dash-card"><p className="eyebrow text-[#8a8f98]">By status</p>{all.length ? <><div className="mt-4 flex h-4 w-full overflow-hidden">{statuses.map(([s, c]) => by(s) ? <div key={s} className={c} style={{ width: `${(by(s) / all.length) * 100}%` }} /> : null)}</div>
        <ul className="mt-4 space-y-1 text-sm">{statuses.map(([s, c]) => <li key={s} className="flex justify-between"><span><i className={`mr-2 inline-block h-2 w-2 ${c}`} />{s.replace('_', ' ')}</span><span>{by(s)}</span></li>)}</ul></> : <p className="mt-4 text-[#8a8f98]">No data yet.</p>}</div>
      <div className="dash-card"><p className="eyebrow text-[#8a8f98]">Most corrected fields</p>{topFields.length ? <ul className="mt-4 space-y-2 text-sm">{topFields.map(([f, n]) => <li key={f} className="flex justify-between"><span className="font-mono">{f}</span><span>{n}</span></li>)}</ul> : <p className="mt-4 text-[#8a8f98]">No corrections yet.</p>}</div>
      <div className="dash-card"><p className="eyebrow text-[#8a8f98]">By document type</p>{Object.keys(typeCount).length ? <ul className="mt-4 space-y-2 text-sm capitalize">{Object.entries(typeCount).map(([t, n]) => <li key={t} className="flex justify-between"><span>{t.replace(/_/g, ' ')}</span><span>{n}</span></li>)}</ul> : <p className="mt-4 text-[#8a8f98]">No data yet.</p>}</div></div></>);
}
