import { getCtx } from '@/lib/dash';
import { PageTitle } from '@/components/dashui';
import TypeManager from '@/components/TypeManager';
import { builtinTypes } from '@/lib/extract';
export default async function Types() {
  const { sb, user } = await getCtx();
  const { data: custom } = await sb.from('doc_types').select('*').order('created_at', { ascending: false });
  return (<><PageTitle title="Document types" sub="Tell FormDigit which fields to extract. No templates to maintain." />
    <h2 className="mb-3 text-xl">Built in</h2>
    <div className="mb-10 grid gap-3 md:grid-cols-2">{builtinTypes().map((t) => (<div key={t.id} className="dash-card"><p className="text-lg">{t.name}</p><p className="mt-1 font-mono text-sm text-[#8a8f98]">{t.fields.join(', ')}{t.table ? ` · table: ${t.table}` : ''}</p></div>))}</div>
    <h2 className="mb-3 text-xl">Your types</h2><TypeManager userId={user.id} custom={custom ?? []} /></>);
}
