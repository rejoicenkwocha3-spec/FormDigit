'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Logo } from './ui';
import { PLATFORM, SOLUTIONS, RESOURCES, COMPANY } from '@/lib/content';

const MENUS = [
  { label: 'Platform', base: '/platform', items: PLATFORM, lead: 'One pipeline from paper to trusted data.' },
  { label: 'Solutions', base: '/solutions', items: SOLUTIONS, lead: 'Built around the documents your team handles.' },
  { label: 'Resources', base: '/resources', items: RESOURCES, lead: 'Guides, ideas and help when you need it.' },
  { label: 'Company', base: '/company', items: COMPANY.filter((c) => !['privacy-policy', 'terms-of-use', 'subprocessors'].includes(c.slug)), lead: 'Who we are and how to reach us.' },
];

export default function Header({ signedIn = false }: { signedIn?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#2a2a2e] bg-black/95 backdrop-blur" onMouseLeave={() => setOpen(null)}>
      <div className="container-x flex h-[84px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {MENUS.map((m) => (
            <div key={m.label} onMouseEnter={() => setOpen(m.label)}>
              <Link href={m.base} className={`px-5 py-8 text-[19px] transition-colors hover:text-sky ${open === m.label ? 'text-sky' : ''}`}>{m.label}</Link>
            </div>
          ))}
          <Link href="/pricing" className="px-5 py-8 text-[19px] hover:text-sky" onMouseEnter={() => setOpen(null)}>Pricing</Link>
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {signedIn ? (
            <Link href="/dashboard" className="btn-outline !py-3">Open dashboard</Link>
          ) : (<>
            <Link href="/login" className="btn !py-3 border border-[#3a3a40] hover:border-white">Sign in</Link>
            <Link href="/signup" className="btn-primary !py-3">Get started</Link>
          </>)}
        </div>
        <button className="lg:hidden p-2" aria-label="Menu" onClick={() => setMobile(!mobile)}>
          <svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none">{mobile ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}</svg>
        </button>
      </div>
      {open && (
        <div className="absolute inset-x-0 top-full hidden border-b border-[#2a2a2e] bg-black lg:block">
          {MENUS.filter((m) => m.label === open).map((m) => (
            <div key={m.label} className="container-x grid grid-cols-[320px_1fr] gap-12 py-10">
              <div><p className="eyebrow text-sky">[ {m.label} ]</p><p className="mt-4 text-3xl font-medium leading-tight tracking-tight">{m.lead}</p>
                <Link href={m.base} onClick={() => setOpen(null)} className="mt-6 inline-block text-sky underline-offset-4 hover:underline">View all →</Link></div>
              <div className="grid grid-cols-3 gap-x-8 gap-y-5">
                {m.items.map((i) => (
                  <Link key={i.slug} href={`${m.base}/${i.slug}`} onClick={() => setOpen(null)} className="group border-t border-[#2a2a2e] pt-4">
                    <span className="eyebrow text-[#8a8f98]">{i.kicker}</span>
                    <span className="mt-1 block text-xl font-medium group-hover:text-sky">{i.title}</span>
                    <span className="mt-1 block text-[15px] leading-snug text-[#9ba0a8] line-clamp-2">{i.summary}</span>
                  </Link>))}
              </div>
            </div>))}
        </div>)}
      {mobile && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#2a2a2e] bg-black px-5 pb-8 lg:hidden">
          {MENUS.map((m) => (
            <details key={m.label} className="border-b border-[#222]">
              <summary className="flex cursor-pointer list-none items-center justify-between py-5 text-xl">{m.label}<span className="text-sky">+</span></summary>
              <div className="pb-4 pl-2">{m.items.map((i) => <Link key={i.slug} onClick={() => setMobile(false)} href={`${m.base}/${i.slug}`} className="block py-2 text-[#b8bcc4]">{i.title}</Link>)}</div>
            </details>))}
          <Link href="/pricing" onClick={() => setMobile(false)} className="block border-b border-[#222] py-5 text-xl">Pricing</Link>
          <div className="mt-6 grid gap-3">
            {signedIn ? <Link href="/dashboard" className="btn-primary">Open dashboard</Link> : (<><Link href="/signup" className="btn-primary">Get started</Link><Link href="/login" className="btn border border-[#3a3a40]">Sign in</Link></>)}
          </div>
        </div>)}
    </header>
  );
}
