import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { builtinTypes } from '@/lib/extract';
import { validate } from '@/lib/validate';
export async function POST(req: Request) {
  const sb = supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const { documentId, fields, rows, approve } = await req.json().catch(() => ({}));
  if (!documentId || typeof fields !== 'object') return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const { data: doc } = await sb.from('documents').select('*').eq('id', documentId).single();
  if (!doc) return NextResponse.json({ error: 'Document not found.' }, { status: 404 });
  const prev = (doc.extracted?.fields ?? {}) as Record<string, any>;
  const edits = Object.keys(fields).filter((k) => String(fields[k] ?? '') !== String(prev[k] ?? ''))
    .map((k) => ({ document_id: doc.id, user_id: user.id, field: k, old_value: prev[k] == null ? null : String(prev[k]), new_value: fields[k] == null ? null : String(fields[k]) }));
  if (edits.length) await sb.from('review_edits').insert(edits);

  let t = builtinTypes().find((x) => x.id === doc.doc_type);
  if (!t && String(doc.doc_type).startsWith('custom:')) { const { data: c } = await sb.from('doc_types').select('*').eq('id', String(doc.doc_type).slice(7)).single(); if (c) t = { id: doc.doc_type, name: c.name, fields: c.fields, table: c.table_name || '' }; }
  const conf = Object.fromEntries(Object.keys(fields).map((k) => [k, 1]));
  const tableRows = Array.isArray(rows) ? rows : doc.tables?.[0]?.rows ?? [];
  const v = t ? validate(t, fields, conf, tableRows, 0) : { issues: [], ok: true };
  if (approve && !v.ok && !req.headers.get('x-force-approve')) return NextResponse.json({ error: 'Some rules still fail.', issues: v.issues }, { status: 422 });
  const upd: any = { extracted: { fields, confidence: { ...(doc.extracted?.confidence ?? {}), ...conf } }, issues: v.issues };
  if (Array.isArray(rows) && doc.tables?.[0]) upd.tables = [{ name: doc.tables[0].name, rows }];
  if (approve) Object.assign(upd, { status: 'approved', reviewed_at: new Date().toISOString(), auto_approved: false });
  const { error } = await sb.from('documents').update(upd).eq('id', doc.id);
  if (error) return NextResponse.json({ error: 'Could not save changes.' }, { status: 500 });
  return NextResponse.json({ ok: true, issues: v.issues, edits: edits.length });
}
