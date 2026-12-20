'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function TypeManager({ userId, custom }: { userId: string; custom: any[] }) {
  const router = useRouter(); const [err, setErr] = useState(''); const [busy, setBusy] = useState(false);
  async function add(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setBusy(true); const f = new FormData(e.currentTarget);
    const fields = String(f.get('fields')).split(',').map((x) => x.trim().toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')).filter(Boolean);
    if (!fields.length) { setErr('Add at least one field.'); setBusy(false); return; }
    const { error } = await supabaseBrowser().from('doc_types').insert({ user_id: userId, name: String(f.get('name')).trim(), fields: Array.from(new Set(fields)).slice(0, 40), table_name: String(f.get('table') || '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_') });
    setBusy(false); if (error) setErr(error.message); else { (e.target as HTMLFormElement).reset(); router.refresh(); }
  }
  async function del(id: string) { if (!confirm('Delete this document type?')) return; await supabaseBrowser().from('doc_types').delete().eq('id', id); router.refresh(); }
  return (<div><form onSubmit={add} className="dash-card grid gap-3"><p className="text-xl">New document type</p>
    <input name="name" required maxLength={80} placeholder="Name, e.g. Purchase order" className="dash-input" />
    <input name="fields" required placeholder="Fields, comma separated: po_number, supplier, order_date, total" className="dash-input" />
    <input name="table" placeholder="Repeating table name (optional), e.g. line_items" className="dash-input" />
    {err && <p className="text-red-400">{err}</p>}<button disabled={busy} className="btn-primary !w-fit !py-3">{busy ? 'Saving…' : 'Create type'}</button></form>
    <ul className="mt-6 space-y-3">{custom.map((c) => (<li key={c.id} className="dash-card flex items-start justify-between gap-4"><div><p className="text-lg">{c.name}</p><p className="mt-1 font-mono text-sm text-[#8a8f98]">{c.fields.join(', ')}{c.table_name ? ` · table: ${c.table_name}` : ''}</p></div>
      <button onClick={() => del(c.id)} className="text-red-400 hover:underline">Delete</button></li>))}</ul></div>);
}
