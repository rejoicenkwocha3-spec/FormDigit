'use client';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function NotifActions() {
  const r = useRouter();
  return <button className="text-sky hover:underline" onClick={async () => { await supabaseBrowser().from('notifications').update({ read: true }).eq('read', false); r.refresh(); }}>Mark all as read</button>;
}
