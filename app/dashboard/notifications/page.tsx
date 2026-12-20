import { getCtx } from '@/lib/dash';
import { PageTitle, Empty } from '@/components/dashui';
import NotifActions from '@/components/NotifActions';
export default async function Notifs() {
  const { sb } = await getCtx(); const { data } = await sb.from('notifications').select('*').order('created_at', { ascending: false }).limit(100);
  return (<><PageTitle title="Notifications"><NotifActions /></PageTitle>
    {data?.length ? <ul className="space-y-3">{data.map((n) => (<li key={n.id} className={`dash-card ${n.read ? 'opacity-60' : '!border-sky/50'}`}><p className="font-medium">{n.title}</p><p className="mt-1 text-[#b4b8c0]">{n.body}</p><p className="mt-2 text-xs text-[#6f747c]">{new Date(n.created_at).toLocaleString()}</p></li>))}</ul> : <Empty>No notifications.</Empty>}</>);
}
