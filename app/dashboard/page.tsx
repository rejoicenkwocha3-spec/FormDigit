import Link from 'next/link';
import { getCtx } from '@/lib/dash';
import { PageTitle, Stat, DocTable, Empty } from '@/components/dashui';
import Uploader from '@/components/Uploader';
import { builtinTypes } from '@/lib/extract';
import { planName } from '@/lib/plans';
export default async function Overview() {
  const { sb, user, profile, plan, used, limit } = await getCtx();
  const [{ data: recent }, { data: all }, { data: custom }] = await Promise.all([
    sb.from('documents').select('id,file_name,doc_type,status,confidence,created_at').order('created_at', { ascending: false }).limit(6),
    sb.from('documents').select('status,auto_approved'),
    sb.from('doc_types').select('id,name'),
  ]);
  const total = all?.length ?? 0; const approved = all?.filter((d) => d.status === 'approved') ?? [];
  const auto = approved.filter((d) => d.auto_approved).length; const review = all?.filter((d) => d.status === 'needs_review').length ?? 0;
  const types = [...builtinTypes().map((t) => ({ id: t.id, name: t.name })), ...(custom ?? []).map((c: any) => ({ id: `custom:${c.id}`, name: c.name }))];
  const pct = Math.min(100, Math.round((used / limit) * 100));
  return (<>
    <PageTitle title={`Welcome${profile?.full_name ? `, ${profile.full_name.split(' ')[0]}` : ''}`} sub="Upload documents, review exceptions and export clean data." />
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Stat label="Documents" value={total} hint="all time" /><Stat label="Needs review" value={review} hint={review ? 'waiting for you' : 'all clear'} />
      <Stat label="Automation rate" value={approved.length ? `${Math.round((auto / approved.length) * 100)}%` : '—'} hint="approved without edits" />
      <Stat label="This month" value={`${used}/${limit}`} hint={`${planName(plan)} plan`} /></div>
    <div className="mt-4 h-2 bg-[#15151a]"><div className={`h-full ${pct > 90 ? 'bg-red-500' : 'bg-sky'}`} style={{ width: `${pct}%` }} /></div>
    {pct >= 80 && <p className="mt-2 text-sm text-amber-300">You have used {pct}% of this month’s documents. <Link href="/dashboard/billing" className="underline">Upgrade</Link></p>}
    <div className="mt-10"><h2 className="mb-4 text-xl">Upload</h2><Uploader userId={user.id} types={types} disabled={used >= limit} /></div>
    <div className="mt-10"><div className="mb-4 flex items-center justify-between"><h2 className="text-xl">Recent documents</h2><Link href="/dashboard/documents" className="text-sky hover:underline">View all</Link></div>
      {recent?.length ? <DocTable docs={recent} /> : <Empty>No documents yet. Upload your first file above.</Empty>}</div></>);
}
