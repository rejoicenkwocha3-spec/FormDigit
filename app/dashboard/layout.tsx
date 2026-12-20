import DashNav from '@/components/DashNav';
import { getCtx } from '@/lib/dash';
export const metadata = { title: 'Dashboard' };
export const dynamic = 'force-dynamic';
export default async function Layout({ children }: { children: React.ReactNode }) {
  const { sb, user } = await getCtx();
  const [{ count: unread }, { count: review }] = await Promise.all([
    sb.from('notifications').select('id', { count: 'exact', head: true }).eq('read', false),
    sb.from('documents').select('id', { count: 'exact', head: true }).eq('status', 'needs_review'),
  ]);
  return (<div className="min-h-screen bg-[#050507] lg:pl-64"><DashNav unread={unread ?? 0} review={review ?? 0} email={user.email ?? ''} />
    <div className="mx-auto max-w-[1200px] px-5 py-8 md:px-10 md:py-10">{children}</div></div>);
}
