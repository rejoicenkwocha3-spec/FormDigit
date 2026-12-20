import Link from 'next/link';
export const PageTitle = ({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) => (
  <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-3xl font-medium tracking-tight md:text-4xl">{title}</h1>{sub && <p className="mt-2 text-[#9ba0a8]">{sub}</p>}</div>{children}</div>);
export const Stat = ({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) => (
  <div className="dash-card"><p className="eyebrow text-[#8a8f98]">{label}</p><p className="mt-3 text-4xl font-medium tracking-tight">{value}</p>{hint && <p className="mt-1 text-sm text-[#8a8f98]">{hint}</p>}</div>);
const tone: Record<string, string> = { approved: 'border-mint/50 text-mint', needs_review: 'border-amber-400/60 text-amber-300', failed: 'border-red-500/60 text-red-400', processing: 'border-sky/60 text-sky', uploaded: 'border-[#555] text-[#aaa]' };
export const StatusPill = ({ s }: { s: string }) => <span className={`inline-block border px-2 py-0.5 font-mono text-xs uppercase ${tone[s] ?? tone.uploaded}`}>{s.replace('_', ' ')}</span>;
export const Empty = ({ children }: { children: React.ReactNode }) => <div className="dash-card py-14 text-center text-[#8a8f98]">{children}</div>;
export function DocTable({ docs }: { docs: any[] }) {
  return (<div className="dash-card overflow-x-auto !p-0"><table className="w-full min-w-[640px] text-left text-[15px]"><thead className="border-b border-[#26262b] font-mono text-xs uppercase text-[#8a8f98]"><tr><th className="p-4">File</th><th>Type</th><th>Status</th><th>Confidence</th><th>Uploaded</th></tr></thead>
    <tbody>{docs.map((d) => (<tr key={d.id} className="border-b border-[#1a1a1f] last:border-0 hover:bg-[#0e0e13]"><td className="p-4"><Link className="text-sky hover:underline" href={`/dashboard/documents/${d.id}`}>{d.file_name}</Link></td>
      <td className="capitalize">{d.doc_type ? d.doc_type.replace(/^custom:.*/, 'custom').replace(/_/g, ' ') : '—'}</td><td><StatusPill s={d.status} /></td>
      <td>{d.confidence != null ? `${Math.round(d.confidence * 100)}%` : '—'}</td><td className="text-[#9ba0a8]">{new Date(d.created_at).toLocaleDateString()}</td></tr>))}</tbody></table></div>);
}
