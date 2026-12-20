import { getCtx } from '@/lib/dash';
import { PageTitle, DocTable, Empty } from '@/components/dashui';
export default async function Review() {
  const { sb } = await getCtx();
  const { data } = await sb.from('documents').select('id,file_name,doc_type,status,confidence,created_at,issues').eq('status', 'needs_review').order('created_at', { ascending: false });
  return (<><PageTitle title="Review queue" sub="Documents that failed a rule or fell below your confidence threshold." />
    {data?.length ? <DocTable docs={data} /> : <Empty>Nothing to review. Every processed document passed its checks.</Empty>}</>);
}
