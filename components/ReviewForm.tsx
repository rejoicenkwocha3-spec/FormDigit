'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function ReviewForm({ doc, fieldNames, conf }: { doc: any; fieldNames: string[]; conf: Record<string, number> }) {
  const router = useRouter();
  const [f, setF] = useState<Record<string, any>>(() => Object.fromEntries(fieldNames.map((k) => [k, doc.extracted?.fields?.[k] ?? ''])));
  const [rows, setRows] = useState<any[]>(doc.tables?.[0]?.rows ?? []);
  const [busy, setBusy] = useState(''); const [msg, setMsg] = useState<{ t: 'ok' | 'err'; s: string; issues?: any[] } | null>(null);
  const issueFor = (k: string) => (doc.issues ?? []).filter((i: any) => i.field === k);
  const cols = Array.from(new Set(rows.flatMap((r) => Object.keys(r))));
  const clean = () => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v === '' ? null : v]));
  async function save(approve: boolean) {
    setBusy(approve ? 'approve' : 'save'); setMsg(null);
    const r = await fetch('/api/documents/review', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ documentId: doc.id, fields: clean(), rows, approve }) });
    const j = await r.json().catch(() => ({})); setBusy('');
    if (r.ok) { setMsg({ t: 'ok', s: approve ? 'Approved.' : `Saved (${j.edits} change${j.edits === 1 ? '' : 's'}).`, issues: j.issues }); router.refresh(); }
    else setMsg({ t: 'err', s: j.error || 'Could not save.', issues: j.issues });
  }
  async function reprocess() {
    setBusy('re'); setMsg(null);
    const r = await fetch('/api/process', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ documentId: doc.id, docType: doc.doc_type }) });
    const j = await r.json().catch(() => ({})); setBusy('');
    if (r.ok) { setMsg({ t: 'ok', s: 'Reprocessed.' }); router.refresh(); setTimeout(() => location.reload(), 400); } else setMsg({ t: 'err', s: j.error || 'Reprocessing failed.' });
  }
  async function remove() {
    if (!confirm('Delete this document and its file permanently?')) return;
    const sb = supabaseBrowser(); await sb.storage.from('documents').remove([doc.storage_path]); await sb.from('documents').delete().eq('id', doc.id); router.replace('/dashboard/documents'); router.refresh();
  }
  return (<div>
    <div className="grid gap-3">{fieldNames.map((k) => { const iss = issueFor(k); return (
      <label key={k} className="block"><span className="flex justify-between text-sm text-[#9ba0a8]"><span className="font-mono uppercase">{k.replace(/_/g, ' ')}</span>{conf[k] != null && <span className={conf[k] < 0.85 ? 'text-amber-300' : ''}>{Math.round(conf[k] * 100)}%</span>}</span>
        <input value={f[k] ?? ''} onChange={(e) => setF({ ...f, [k]: e.target.value })} className={`dash-input mt-1 ${iss.some((i: any) => i.level === 'error') ? '!border-red-500/70' : iss.length ? '!border-amber-400/60' : ''}`} />
        {iss.map((i: any, n: number) => <span key={n} className={`mt-1 block text-sm ${i.level === 'error' ? 'text-red-400' : 'text-amber-300'}`}>{i.message}</span>)}</label>); })}</div>
    {rows.length > 0 && <div className="mt-6 overflow-x-auto"><p className="eyebrow mb-2 text-[#8a8f98]">{doc.tables[0].name.replace(/_/g, ' ')}</p>
      <table className="w-full text-sm"><thead><tr>{cols.map((c) => <th key={c} className="p-1 text-left font-mono text-xs uppercase text-[#8a8f98]">{c}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{cols.map((c) => <td key={c} className="p-1"><input className="dash-input !py-1.5" value={r[c] ?? ''} onChange={(e) => setRows(rows.map((x, k) => (k === i ? { ...x, [c]: e.target.value } : x)))} /></td>)}</tr>)}</tbody></table></div>}
    {msg && <div role="status" className={`mt-5 border p-3 text-sm ${msg.t === 'ok' ? 'border-mint/50 text-mint' : 'border-red-500/50 text-red-300'}`}>{msg.s}{msg.issues?.filter((i: any) => i.level === 'error').map((i: any, n: number) => <div key={n}>• {i.field}: {i.message}</div>)}</div>}
    <div className="mt-6 flex flex-wrap gap-3">
      <button disabled={!!busy} onClick={() => save(true)} className="btn-primary !py-3 disabled:opacity-60">{busy === 'approve' ? 'Approving…' : 'Approve'}</button>
      <button disabled={!!busy} onClick={() => save(false)} className="btn-outline !py-3 disabled:opacity-60">{busy === 'save' ? 'Saving…' : 'Save edits'}</button>
      <button disabled={!!busy} onClick={reprocess} className="btn !py-3 border border-[#3a3a40] hover:border-white disabled:opacity-60">{busy === 're' ? 'Processing…' : 'Reprocess'}</button>
      <button onClick={remove} className="btn !py-3 text-red-400 hover:text-red-300">Delete</button></div></div>);
}
