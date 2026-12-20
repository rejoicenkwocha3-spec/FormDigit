import Link from 'next/link';
import { getCtx } from '@/lib/dash';
import { PageTitle, DocTable, Empty } from '@/components/dashui';
import Uploader from '@/components/Uploader';
import { builtinTypes } from '@/lib/extract';
export default async function Docs({ searchParams }: { searchParams: { status?: string; q?: string } }) {
  const { sb, user, used, limit } = await getCtx();
  let q = sb.from('documents').select('id,file_name,doc_type,status,confidence,created_at').order('created_at', { ascending: false }).limit(200);
  if (searchParams.status) q = q.eq('status', searchParams.status);
  if (searchParams.q) q = q.ilike('file_name', `%${searchParams.q.replace(/[%,]/g, '')}%`);
  const [{ data: docs }, { data: custom }] = await Promise.all([q, sb.from('doc_types').select('id,name')]);
  const types = [...builtinTypes().map((t) => ({ id: t.id, name: t.name })), ...(custom ?? []).map((c: any) => ({ id: `custom:${c.id}`, name: c.name }))];
  return (<><PageTitle title="Documents" sub="Everything you have uploaded.">
    <div className="flex gap-2"><a href="/api/export?format=csv" className="btn-outline !px-4 !py-2 !text-[15px]">Export approved CSV</a><a href="/api/export?format=json" className="btn-outline !px-4 !py-2 !text-[15px]">JSON</a></div></PageTitle>
    <Uploader userId={user.id} types={types} disabled={used >= limit} />
    <form className="my-6 flex flex-wrap gap-3"><input name="q" defaultValue={searchParams.q} placeholder="Search file name" className="dash-input !w-64" />
      <select name="status" defaultValue={searchParams.status ?? ''} className="dash-input !w-48"><option value="">All statuses</option>{['approved', 'needs_review', 'failed', 'processing', 'uploaded'].map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}</select>
      <button className="btn-outline !px-5 !py-2 !text-[15px]">Filter</button>{(searchParams.q || searchParams.status) && <Link href="/dashboard/documents" className="self-center text-sky">Clear</Link>}</form>
    {docs?.length ? <DocTable docs={docs} /> : <Empty>No documents match.</Empty>}</>);
}
