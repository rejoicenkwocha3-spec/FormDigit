import { NextResponse } from 'next/server';
import { supabaseServer } from '@/lib/supabase/server';
import { builtinTypes, classify, extract, type TypeDef } from '@/lib/extract';
import { validate } from '@/lib/validate';
import { periodStart, planDocs } from '@/lib/usage';
export const maxDuration = 120;

export async function POST(req: Request) {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  const { documentId, docType } = await req.json().catch(() => ({}));
  if (!documentId) return NextResponse.json({ error: 'documentId is required.' }, { status: 400 });

  const { data: doc } = await sb.from('documents').select('*').eq('id', documentId).single();
  if (!doc) return NextResponse.json({ error: 'Document not found.' }, { status: 404 });
  const { data: profile } = await sb.from('profiles').select('plan, review_threshold').eq('id', user.id).single();
  const limit = planDocs(profile?.plan);
  const { count } = await sb.from('usage_events').select('id', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', periodStart());
  if ((count ?? 0) >= limit) {
    await sb.from('documents').update({ status: 'failed', error: 'Monthly document limit reached. Upgrade your plan to continue.' }).eq('id', doc.id);
    return NextResponse.json({ error: 'Monthly document limit reached. Upgrade your plan to continue.', code: 'limit' }, { status: 402 });
  }
  await sb.from('documents').update({ status: 'processing', error: null }).eq('id', doc.id);
  try {
    const { data: blob, error: dlErr } = await sb.storage.from('documents').download(doc.storage_path);
    if (dlErr || !blob) throw new Error('Could not read the stored file.');
    const b64 = Buffer.from(await blob.arrayBuffer()).toString('base64');
    const mime = doc.mime_type || 'application/pdf';

    const { data: custom } = await sb.from('doc_types').select('*').eq('user_id', user.id);
    const types: TypeDef[] = [...builtinTypes(), ...(custom ?? []).map((c: any) => ({ id: `custom:${c.id}`, name: c.name, fields: c.fields, table: c.table_name || '' }))];

    let typeId: string = docType && docType !== 'auto' ? docType : doc.doc_type && doc.doc_type !== 'auto' ? doc.doc_type : '';
    let classConf = 1;
    if (!typeId) { const c = await classify(b64, mime, types); typeId = c.docType; classConf = c.confidence; }
    const t = types.find((x) => x.id === typeId);
    if (!t) {
      await sb.from('documents').update({ doc_type: typeId, status: 'needs_review', confidence: classConf, issues: [{ field: 'doc_type', level: 'error', message: 'Document type not recognised. Choose a type and reprocess.' }], processed_at: new Date().toISOString() }).eq('id', doc.id);
      await sb.from('usage_events').insert({ user_id: user.id, document_id: doc.id });
      return NextResponse.json({ ok: true, status: 'needs_review' });
    }
    const ex = await extract(b64, mime, t);
    const threshold = Number(profile?.review_threshold ?? 0.85);
    const v = validate(t, ex.fields, ex.conf, ex.rows, threshold);
    const issues = classConf < threshold ? [{ field: 'doc_type', level: 'warn', message: `Low classification confidence (${Math.round(classConf * 100)}%)` }, ...v.issues] : v.issues;
    const status = v.ok && classConf >= threshold ? 'approved' : 'needs_review';
    const confidence = Math.min(v.minConfidence, classConf);
    await sb.from('documents').update({
      doc_type: t.id, status, confidence, extracted: { fields: ex.fields, confidence: ex.conf }, tables: t.table ? [{ name: t.table, rows: ex.rows }] : [],
      issues, auto_approved: status === 'approved', error: null, processed_at: new Date().toISOString(),
    }).eq('id', doc.id);
    await sb.from('usage_events').insert({ user_id: user.id, document_id: doc.id });
    if (status === 'needs_review') await sb.from('notifications').insert({ user_id: user.id, title: 'Document needs review', body: `${doc.file_name} was flagged: ${issues.length} item(s) to check.` });
    return NextResponse.json({ ok: true, status });
  } catch (e: any) {
    await sb.from('documents').update({ status: 'failed', error: e?.message || 'Processing failed.' }).eq('id', doc.id);
    return NextResponse.json({ error: e?.message || 'Processing failed.' }, { status: 500 });
  }
}
