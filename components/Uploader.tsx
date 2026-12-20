'use client';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
const OK = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp'];
const MAX = 15 * 1024 * 1024;
interface Item { name: string; state: 'queued' | 'uploading' | 'processing' | 'done' | 'error'; msg?: string; }
export default function Uploader({ userId, types, disabled }: { userId: string; types: { id: string; name: string }[]; disabled?: boolean }) {
  const router = useRouter(); const input = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<Item[]>([]); const [type, setType] = useState('auto'); const [drag, setDrag] = useState(false);
  const set = (i: number, p: Partial<Item>) => setItems((a) => a.map((x, k) => (k === i ? { ...x, ...p } : x)));
  async function run(files: File[]) {
    const sb = supabaseBrowser(); const base = items.length;
    setItems((a) => [...a, ...files.map((f) => ({ name: f.name, state: 'queued' as const }))]);
    for (let n = 0; n < files.length; n++) {
      const f = files[n]; const i = base + n;
      if (!OK.includes(f.type)) { set(i, { state: 'error', msg: 'Unsupported type. Use PDF, JPG, PNG or WebP.' }); continue; }
      if (f.size > MAX) { set(i, { state: 'error', msg: 'File is larger than 15 MB.' }); continue; }
      set(i, { state: 'uploading' });
      const path = `${userId}/${crypto.randomUUID()}-${f.name.replace(/[^\w.\-]+/g, '_')}`;
      const up = await sb.storage.from('documents').upload(path, f, { contentType: f.type });
      if (up.error) { set(i, { state: 'error', msg: up.error.message }); continue; }
      const { data: row, error } = await sb.from('documents').insert({ user_id: userId, file_name: f.name, storage_path: path, mime_type: f.type, size_bytes: f.size, doc_type: type === 'auto' ? null : type, status: 'uploaded' }).select('id').single();
      if (error || !row) { set(i, { state: 'error', msg: error?.message || 'Could not save record.' }); continue; }
      set(i, { state: 'processing' });
      const r = await fetch('/api/process', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ documentId: row.id, docType: type }) });
      const j = await r.json().catch(() => ({}));
      set(i, r.ok ? { state: 'done', msg: j.status === 'approved' ? 'Approved automatically' : 'Needs review' } : { state: 'error', msg: j.error || 'Processing failed' });
    }
    router.refresh();
  }
  return (
    <div className="dash-card">
      <div className="mb-4 flex flex-wrap items-center gap-3"><label className="text-sm text-[#9ba0a8]">Document type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} className="dash-input !w-auto"><option value="auto">Detect automatically</option>{types.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}</select></div>
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); if (!disabled) run(Array.from(e.dataTransfer.files)); }}
        onClick={() => !disabled && input.current?.click()} className={`cursor-pointer border border-dashed px-6 py-12 text-center ${drag ? 'border-sky bg-[#0a1a2a]' : 'border-[#3a3a44]'} ${disabled ? 'opacity-50' : ''}`}>
        <p className="text-xl">{disabled ? 'Monthly limit reached. Upgrade to keep processing.' : 'Drop files here or click to browse'}</p><p className="mt-2 text-sm text-[#8a8f98]">PDF, JPG, PNG, WebP · up to 15 MB each · multiple files supported</p>
        <input ref={input} type="file" multiple hidden accept=".pdf,image/jpeg,image/png,image/webp" onChange={(e) => { if (e.target.files) run(Array.from(e.target.files)); e.target.value = ''; }} /></div>
      {items.length > 0 && <ul className="mt-4 space-y-2 text-[15px]">{items.map((it, k) => (<li key={k} className="flex items-center justify-between gap-4 border border-[#26262b] px-3 py-2"><span className="truncate">{it.name}</span>
        <span className={it.state === 'error' ? 'text-red-400' : it.state === 'done' ? 'text-mint' : 'text-sky'}>{it.state === 'done' || it.state === 'error' ? it.msg : it.state + '…'}</span></li>))}</ul>}
    </div>);
}
