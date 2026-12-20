import Link from 'next/link';
import PageHero from './PageHero';
import { Btn, Arrow } from './ui';
import type { Page } from '@/lib/content';
export default function DetailPage({ page, base, siblings, label }: { page: Page; base: string; siblings: Page[]; label: string }) {
  return (<>
    <PageHero kicker={page.kicker} title={page.title} summary={page.summary} />
    <section className="bg-black py-24"><div className="container-x">
      <div className="grid gap-0 border border-[#2b2b2f] md:grid-cols-3">
        {page.points.map((p, i) => (
          <div key={p.t} className="border-b border-[#2b2b2f] p-10 last:border-0 md:border-b-0 md:border-r md:last:border-r-0">
            <p className="font-mono text-sky">0{i + 1}</p><h3 className="h-card mt-6">{p.t}</h3><p className="mt-4 text-lg leading-relaxed text-[#b4b8c0]">{p.d}</p></div>))}
      </div></div></section>
    {page.steps && <section className="bg-black pb-24"><div className="container-x"><h2 className="h-section">How it flows</h2>
      <ol className="mt-12 grid gap-0 border-t border-[#2b2b2f] md:grid-cols-5">{page.steps.map((s, i) => (
        <li key={s} className="border-b border-[#2b2b2f] p-6 md:border-b-0 md:border-r md:last:border-r-0"><span className="font-mono text-mint">[{i + 1}]</span><p className="mt-3 text-xl">{s}</p></li>))}</ol></div></section>}
    <section className="bg-black pb-24"><div className="container-x"><h2 className="h-card">More in {label}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{siblings.filter((s) => s.slug !== page.slug).slice(0, 6).map((s) => (
        <Link key={s.slug} href={`${base}/${s.slug}`} className="group border border-[#2b2b2f] p-6 hover:border-sky"><span className="eyebrow text-[#8a8f98]">{s.kicker}</span>
          <p className="mt-2 text-xl font-medium group-hover:text-sky">{s.title}</p><span className="mt-4 inline-flex items-center gap-2 text-sky">Open <Arrow /></span></Link>))}</div></div></section>
    <section className="noise-navy py-24 text-center"><div className="container-x"><h2 className="h-section">Ready to see it on your documents?</h2>
      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Btn href="/signup" v="light">Get started</Btn><Btn href="/login" v="outline">Sign in</Btn></div></div></section>
  </>);
}
