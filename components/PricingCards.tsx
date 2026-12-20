import Link from 'next/link';
import { PLANS } from '@/lib/plans';
export default function PricingCards({ signedIn = false }: { signedIn?: boolean }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((p) => (
        <div key={p.id} className={`relative flex flex-col border p-8 ${p.highlight ? 'border-sky bg-[#06101c]' : 'border-[#2b2b2f] bg-[#0a0a0c]'}`}>
          {p.highlight && <span className="eyebrow absolute -top-3 left-8 bg-sky px-3 py-1 text-black">Most popular</span>}
          <p className="eyebrow text-sky">[ {p.name} ]</p>
          <p className="mt-6 flex items-baseline gap-2"><span className="text-6xl font-medium tracking-tight">${p.price}</span><span className="text-[#9ba0a8]">/ month</span></p>
          <p className="mt-4 min-h-[56px] text-[#b4b8c0]">{p.blurb}</p>
          <div className="dashed-rule my-6 text-[#666]" />
          <ul className="flex-1 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-3 text-[17px]"><span className="text-mint">✓</span>{f}</li>)}</ul>
          <Link href={signedIn ? '/dashboard/billing' : `/signup?plan=${p.id}`} className={`${p.highlight ? 'btn-primary' : 'btn-outline'} mt-8`}>Choose {p.name}<span aria-hidden>→</span></Link>
        </div>))}
    </div>);
}
