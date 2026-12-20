import { redirect } from 'next/navigation';
import { supabaseServer } from './supabase/server';
import { periodStart, planDocs } from './usage';
export async function getCtx() {
  const sb = supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect('/login');
  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
  const { count } = await sb.from('usage_events').select('id', { count: 'exact', head: true }).eq('user_id', user.id).gte('created_at', periodStart());
  const plan = profile?.plan ?? 'trial';
  return { sb, user, profile, plan, used: count ?? 0, limit: planDocs(plan) };
}
export const typeLabel = (t: string | null | undefined) => (t ? t.replace(/^custom:.*/, 'Custom').replace(/_/g, ' ') : 'Unclassified');
