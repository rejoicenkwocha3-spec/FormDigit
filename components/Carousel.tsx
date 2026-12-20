'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { Arrow } from './ui';
export interface Slide { tag: string; title: string; href: string; cta: string; tone: 'blue' | 'dark' | 'mint' | 'violet'; }
const bg: Record<Slide['tone'], string> = { blue: 'bg-[radial-gradient(ellipse_at_70%_50%,#0b2d78,#02050f_70%)]', dark: 'bg-[#141416]', mint: 'bg-[radial-gradient(ellipse_at_30%_60%,#073b3a,#020a0a_70%)]', violet: 'bg-[radial-gradient(ellipse_at_70%_40%,#2d1670,#06030f_70%)]' };
export default function Carousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0); const paused = useRef(false);
  useEffect(() => { const t = setInterval(() => { if (!paused.current) setI((x) => (x + 1) % slides.length); }, 5500); return () => clearInterval(t); }, [slides.length]);
  return (
    <div onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
      <div className="overflow-hidden"><div className="flex gap-5 transition-transform duration-700 ease-out md:gap-10" style={{ transform: `translateX(calc(${-i} * (min(1060px, 86vw) + 2.5rem) + (100vw - min(1060px, 86vw)) / 2 - 0px))` }}>
        {slides.map((s, k) => (
          <article key={s.title} className={`relative h-[330px] w-[min(1060px,86vw)] shrink-0 border border-[#3a3a40] p-6 transition-opacity md:h-[510px] md:p-12 ${bg[s.tone]} ${k === i ? 'opacity-100' : 'opacity-45'}`}>
            <p className="eyebrow">[ {s.tag} ]</p>
            <h3 className="mt-6 max-w-[620px] text-2xl leading-snug md:text-[34px]">{s.title}</h3>
            <div className="absolute inset-x-6 bottom-8 md:inset-x-12"><div className="dashed-rule mb-8 text-[#888]" />
              <Link href={s.href} className={`inline-flex items-center gap-2 text-xl font-medium ${s.tone === 'mint' ? 'text-mint' : 'text-sky'}`}>{s.cta}<Arrow /></Link></div>
          </article>))}
      </div></div>
      <div className="mt-10 flex justify-center gap-4">{slides.map((s, k) => (
        <button key={s.title} aria-label={`Slide ${k + 1}`} onClick={() => setI(k)} className="h-3 w-24 md:w-44"><span className={`block h-[3px] w-full ${k === i ? 'bg-white' : 'bg-[#4a4a50]'}`} /></button>))}</div>
    </div>);
}
