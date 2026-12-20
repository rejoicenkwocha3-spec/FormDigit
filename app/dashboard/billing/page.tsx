import { getCtx } from '@/lib/dash';
import { PageTitle } from '@/components/dashui';
import { PLANS, planName } from '@/lib/plans';
export default async function Billing({ searchParams }: { searchParams: { paid?: string } }) {
  const { sb, user, profile, plan, used, limit } = await getCtx();
  const { data: pays } = await sb.from('payments').select('*').order('created_at', { ascending: false }).limit(20);
  const link = (base?: string) => { if (!base) return '#'; const u = new URL(base); u.searchParams.set('client_reference_id', user.id); if (user.email) u.searchParams.set('prefilled_email', user.email); return u.toString(); };
  return (<><PageTitle title="Billing" sub="Your plan, usage and payment history." />
    {searchParams.paid && <p className="mb-6 border border-sky/50 bg-[#06101c] p-4 text-sky">Thanks! Your plan updates as soon as Stripe confirms the payment. This normally takes a few seconds. Refresh this page to check.</p>}
    <div className="dash-card"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="eyebrow text-[#8a8f98]">Current plan</p><p className="mt-2 text-3xl">{planName(plan)}</p></div>
      <div className="min-w-[240px]"><p className="text-sm text-[#9ba0a8]">{used} of {limit} documents used this month</p><div className="mt-2 h-2 bg-[#15151a]"><div className="h-full bg-sky" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div></div></div>
      {profile?.plan_updated_at && <p className="mt-4 text-sm text-[#8a8f98]">Plan updated {new Date(profile.plan_updated_at).toLocaleDateString()}</p>}</div>
    <h2 className="mb-4 mt-10 text-xl">Change plan</h2>
    <div className="grid gap-4 lg:grid-cols-3">{PLANS.map((p) => (<div key={p.id} className={`dash-card flex flex-col ${plan === p.id ? '!border-mint' : p.highlight ? '!border-sky' : ''}`}>
      <p className="eyebrow text-sky">[ {p.name} ]</p><p className="mt-3 text-4xl">${p.price}<span className="text-base text-[#8a8f98]"> / month</span></p><p className="mt-1 text-sm text-[#8a8f98]">{p.docs.toLocaleString()} documents · {p.seats}</p>
      <ul className="my-4 flex-1 space-y-1 text-sm text-[#c0c4cb]">{p.features.slice(0, 5).map((f) => <li key={f}>✓ {f}</li>)}</ul>
      {plan === p.id ? <span className="border border-mint px-4 py-3 text-center text-mint">Current plan</span> : <a href={link(p.link)} className="btn-primary !justify-center !py-3">Upgrade to {p.name}</a>}</div>))}</div>
    <p className="mt-4 text-sm text-[#8a8f98]">Payments are processed by Stripe. Your plan is applied only after Stripe sends a verified payment confirmation, not when you return to this page.</p>
    <h2 className="mb-4 mt-10 text-xl">Payment history</h2>
    {pays?.length ? <div className="dash-card !p-0"><table className="w-full text-left text-[15px]"><tbody>{pays.map((p) => (<tr key={p.id} className="border-b border-[#1a1a1f] last:border-0"><td className="p-4">{new Date(p.created_at).toLocaleDateString()}</td><td className="capitalize">{p.plan ?? '—'}</td><td className="text-right p-4">${((p.amount_total ?? 0) / 100).toFixed(2)} {p.currency?.toUpperCase()}</td></tr>))}</tbody></table></div> : <p className="text-[#8a8f98]">No payments yet.</p>}</>);
}
