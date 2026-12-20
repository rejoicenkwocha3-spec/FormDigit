import Link from 'next/link';
import PageHero from './PageHero';
import { Arrow } from './ui';
import type { Page } from '@/lib/content';
export default function IndexPage({ title, kicker, summary, base, items }: { title: string; kicker: string; summary: string; base: string; items: Page[] }) {
  return (<><PageHero kicker={kicker} title={title} summary={summary} />
    <section className="bg-black py-24"><div className="container-x grid border border-[#2b2b2f] md:grid-cols-2 lg:grid-cols-3">
      {items.map((s) => (<Link key={s.slug} href={`${base}/${s.slug}`} className="group border-b border-r border-[#2b2b2f] p-10 transition-colors hover:bg-[#08121c]">
        <span className="eyebrow text-sky">[ {s.kicker} ]</span><h3 className="h-card mt-5 group-hover:text-sky">{s.title}</h3>
        <p className="mt-4 text-lg leading-relaxed text-[#b4b8c0]">{s.summary}</p><span className="mt-8 inline-flex items-center gap-2 text-sky">Learn more <Arrow /></span></Link>))}
    </div></section></>);
}
