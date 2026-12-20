'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
const NAV = [
  ['Overview', '/dashboard'], ['Documents', '/dashboard/documents'], ['Review queue', '/dashboard/review'], ['Document types', '/dashboard/types'],
  ['Analytics', '/dashboard/analytics'], ['Notifications', '/dashboard/notifications'], ['Billing', '/dashboard/billing'], ['Settings', '/dashboard/settings'],
];
export default function DashNav({ unread, review, email }: { unread: number; review: number; email: string }) {
  const p = usePathname(); const [open, setOpen] = useState(false);
  const links = NAV.map(([l, h]) => {
    const active = h === '/dashboard' ? p === h : p.startsWith(h);
    const badge = l === 'Notifications' ? unread : l === 'Review queue' ? review : 0;
    return (<Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center justify-between px-4 py-3 text-[16px] ${active ? 'bg-[#0c1b2b] text-sky' : 'text-[#c0c4cb] hover:bg-[#111]'}`}>
      {l}{badge > 0 && <span className="bg-sky px-2 text-sm text-black">{badge}</span>}</Link>);
  });
  return (<>
    <div className="flex items-center justify-between border-b border-[#222] bg-black px-5 py-4 lg:hidden"><Link href="/" className="flex items-center gap-2 font-semibold"><img src="/logo.png" alt="" className="h-7" />FormDigit</Link>
      <button onClick={() => setOpen(!open)} aria-label="Menu" className="p-1"><svg width="26" height="26" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none"><path d="M3 7h18M3 12h18M3 17h18" /></svg></button></div>
    <aside className={`${open ? 'block' : 'hidden'} w-full shrink-0 border-r border-[#222] bg-black lg:fixed lg:inset-y-0 lg:block lg:w-64`}>
      <Link href="/" className="hidden items-center gap-3 px-5 py-6 text-xl font-semibold lg:flex"><img src="/logo.png" alt="" className="h-8" />FormDigit</Link>
      <nav className="px-3 lg:mt-2">{links}</nav>
      <div className="border-t border-[#222] p-5 text-sm text-[#8a8f98] lg:absolute lg:bottom-0 lg:w-full"><p className="truncate">{email}</p>
        <form action="/auth/signout" method="post"><button className="mt-2 text-sky hover:underline">Sign out</button></form></div>
    </aside></>);
}
