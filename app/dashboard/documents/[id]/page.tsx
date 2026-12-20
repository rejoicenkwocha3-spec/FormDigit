import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCtx } from '@/lib/dash';
import { PageTitle, StatusPill } from '@/components/dashui';
import ReviewForm from '@/components/ReviewForm';
import { builtinTypes } from '@/lib/extract';
export default async function Doc({ params }: { params: { id: string } }) {
  const { sb } = await getCtx();
  const { data: doc } = await sb.from('documents').select('*').eq('id', params.id).maybeSingle();
  if (!doc) notFound();
  const { data: signed } = await sb.storage.from('documents').createSignedUrl(doc.storage_path, 3600);
  let names: string[] = builtinTypes().find((t) => t.id === doc.doc_type)?.fields ?? [];
  if (doc.doc_type?.startsWith('custom:')) { const { data: c } = await sb.from('doc_types').select('fields').eq('id', doc.doc_type.slice(7)).maybeSingle(); names = c?.fields ?? []; }
  if (!names.length) names = Object.keys(doc.extracted?.fields ?? {});
  const { data: edits } = await sb.from('review_edits').select('field,old_value,new_value,created_at').eq('document_id', doc.id).order('created_at', { ascending: false }).limit(20);
  const isPdf = doc.mime_type === 'application/pdf';
  return (<>
    <PageTitle title={doc.file_name} sub={`Type: ${doc.doc_type?.replace(/^custom:.*/, 'custom').replace(/_/g, ' ') ?? 'unclassified'}`}>
      <div className="flex items-center gap-3"><StatusPill s={doc.status} /><a className="text-sky hover:underline" href={`/api/export?id=${doc.id}&format=json`}>JSON</a><a className="text-sky hover:underline" href={`/api/export?id=${doc.id}&format=csv`}>CSV</a></div></PageTitle>
    {doc.error && <p className="mb-4 border border-red-500/50 bg-red-950/30 p-3 text-red-300">{doc.error}</p>}
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="dash-card h-fit !p-2 lg:sticky lg:top-6">{signed?.signedUrl ? (isPdf ? <iframe src={signed.signedUrl} className="h-[75vh] w-full bg-white" title="Original document" /> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={signed.signedUrl} alt="Original document" className="max-h-[75vh] w-full object-contain" />) : <p className="p-10 text-center text-[#8a8f98]">Preview unavailable.</p>}</div>
      <div className="dash-card">{doc.status === 'uploaded' || doc.status === 'processing' || doc.status === 'failed' || !names.length ? <p className="mb-4 text-[#9ba0a8]">{doc.status === 'failed' ? 'Processing failed. You can retry below.' : 'This document has not been processed yet.'}</p> : null}
        <ReviewForm key={doc.processed_at + doc.status} doc={doc} fieldNames={names} conf={doc.extracted?.confidence ?? {}} />
        {edits && edits.length > 0 && <div className="mt-8 border-t border-[#26262b] pt-4"><p className="eyebrow mb-2 text-[#8a8f98]">Correction history</p>
          <ul className="space-y-1 text-sm text-[#9ba0a8]">{edits.map((e, i) => <li key={i}><span className="font-mono">{e.field}</span>: {e.old_value ?? '∅'} → {e.new_value ?? '∅'}</li>)}</ul></div>}</div></div>
    <p className="mt-6"><Link href="/dashboard/documents" className="text-sky hover:underline">← Back to documents</Link></p></>);
}
