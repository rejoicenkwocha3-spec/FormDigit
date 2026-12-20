'use client';
import { useState } from 'react';
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [o, setO] = useState<number | null>(0);
  return (<div className="border-t border-[#2b2b2f]">{items.map((f, i) => (
    <div key={f.q} className="border-b border-[#2b2b2f]">
      <button className="flex w-full items-center justify-between gap-6 py-7 text-left text-xl md:text-2xl" onClick={() => setO(o === i ? null : i)} aria-expanded={o === i}>
        {f.q}<span className="text-3xl text-sky">{o === i ? '−' : '+'}</span></button>
      {o === i && <p className="max-w-3xl pb-8 text-lg leading-relaxed text-[#b4b8c0]">{f.a}</p>}
    </div>))}</div>);
}
