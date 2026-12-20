import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
const esc = (v: any) => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export async function GET(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const u = new URL(req.url); const id = u.searchParams.get('id'); const format = u.searchParams.get('format') === 'csv' ? 'csv' : 'json';
  let q = sb.from('documents').select('*').order('created_at', { ascending: false }).limit(5000);
  if (id) q = q.eq('id', id); else q = q.in('status', ['approved']);
  const { data: docs, error } = await q;
  if (error || !docs?.length) return NextResponse.json({ error: 'Nothing to export.' }, { status: 404 });
  const records = docs.map((d: any) => ({ id: d.id, file_name: d.file_name, document_type: d.doc_type, status: d.status, reviewed: !d.auto_approved && !!d.reviewed_at, processed_at: d.processed_at, ...d.extracted?.fields, tables: d.tables }));
  if (format === 'json') return new NextResponse(JSON.stringify(id ? records[0] : records, null, 2), { headers: { 'content-type': 'application/json', 'content-disposition': `attachment; filename="formdigit-${id ?? 'export'}.json"` } });
  const cols = Array.from(new Set(records.flatMap((r) => Object.keys(r))));
  const csv = [cols.join(','), ...records.map((r: any) => cols.map((c) => esc(r[c])).join(','))].join('\n');
  return new NextResponse(csv, { headers: { 'content-type': 'text/csv', 'content-disposition': `attachment; filename="formdigit-${id ?? 'export'}.csv"` } });
}
