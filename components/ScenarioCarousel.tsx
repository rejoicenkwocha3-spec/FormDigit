'use client';
import Link from 'next/link';
import { useState } from 'react';
const S = [
  { logo: 'Accounts payable', q: 'Invoices arrive as PDFs, photos and scans. FormDigit reads each one, checks that the lines add up to the total, and queues only the mismatches for a person.', who: 'Example workflow', role: 'Finance operations', href: '/solutions/accounts-payable' },
  { logo: 'Insurance', q: 'Claim packets mix typed letters and handwritten forms. Every document is classified, read and held to one schema before an adjuster opens the file.', who: 'Example workflow', role: 'Claims intake', href: '/solutions/insurance' },
  { logo: 'Public sector', q: 'A backlog of paper applications becomes structured case data, with caseworkers approving the records the system cannot be sure of.', who: 'Example workflow', role: 'Citizen services', href: '/solutions/public-sector' },
];
export default function ScenarioCarousel() {
  const [i, setI] = useState(0); const s = S[i];
  const Arrowbtn = ({ d, l }: { d: number; l: string }) => (
    <button aria-label={l} onClick={() => setI((i + d + S.length) % S.length)} className="hidden h-[92px] w-[92px] shrink-0 items-center justify-center border border-mint bg-[#04201f]/80 text-mint hover:bg-mint hover:text-black md:flex"><svg width="26" height="26" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">{d < 0 ? <path d="M17 10H4M9 5l-5 5 5 5" /> : <path d="M3 10h13M11 5l5 5-5 5" />}</svg></button>);
  return (
    <div className="flex items-center gap-6">
      <Arrowbtn d={-1} l="Previous" />
      <div className="w-full bg-white p-8 text-black md:p-16">
        <p className="text-2xl font-bold tracking-tight text-[#0a5a8c]">{s.logo}</p><div className="dashed-rule my-8" />
        <p className="max-w-4xl text-3xl leading-[1.25] tracking-tight md:text-[52px]">{s.q}</p>
        <div className="mt-16"><p className="text-xl font-semibold">{s.who}</p><p className="text-lg text-[#444]">{s.role}</p>
          <Link href={s.href} className="btn-mint mt-8">View the workflow<span>→</span></Link></div>
        <div className="mt-8 flex gap-2 md:hidden">{S.map((_, k) => <button key={k} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className={`h-2 w-8 ${k === i ? 'bg-black' : 'bg-[#bbb]'}`} />)}</div>
      </div>
      <Arrowbtn d={1} l="Next" />
    </div>);
}
