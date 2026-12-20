import Link from 'next/link';
import PageHero from './PageHero';
import Pipeline from './Pipeline';
import Faq from './Faq';
import LeadForm from './LeadForm';
import { Btn, Arrow, Eyebrow } from './ui';
import { FAQ, RESOURCES, type Page } from '@/lib/content';

/** Template mirrors the reference inner pages: hero → feature rows → pipeline → accordion → doc types → related → FAQ → form. */
export default function DetailPage({ page, base, siblings, label }: { page: Page; base: string; siblings: Page[]; label: string }) {
  const faq = page.faq ?? FAQ.slice(0, 4);
  const related = RESOURCES.filter((r) => ['guides', 'blog', 'what-is-idp'].includes(r.slug) && !(base === '/resources' && r.slug === page.slug));
  return (<>
    <PageHero kicker={page.kicker} title={page.title} summary={page.summary} />

    {page.points.length > 0 && <section className="bg-black py-24"><div className="container-x">
      <h2 className="h-section max-w-4xl">Unlock new levels of <span className="grad-text">efficiency and accuracy</span></h2>
      <div className="mt-16 space-y-0 border-t border-[#2b2b2f]">
        {page.points.map((p, i) => (
          <div key={p.t} className="grid gap-6 border-b border-[#2b2b2f] py-10 md:grid-cols-[120px_1fr_1.2fr] md:gap-12">
            <p className="font-mono text-2xl text-sky">[0{i + 1}]</p><h3 className="h-card">{p.t}</h3><p className="text-lg leading-relaxed text-[#b4b8c0]">{p.d}</p></div>))}
      </div></div></section>}

    {page.sections && <section className="bg-black pb-24"><div className="container-x space-y-14">{page.sections.map((s) => (
      <div key={s.h} className="grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-16"><h2 className="h-card !text-3xl md:!text-4xl">{s.h}</h2><p className="text-xl leading-relaxed text-[#c9cdd4]">{s.body}</p></div>))}</div></section>}

    {base !== '/company' && <section className="bg-black py-24"><div className="container-x"><h2 className="h-section text-center">Meet the <span className="grad-text">FormDigit pipeline</span></h2>
      <p className="mx-auto mt-6 max-w-3xl text-center text-xl text-[#b4b8c0]">Every document follows the same path, from the moment it arrives to the moment clean data leaves.</p><div className="mt-14"><Pipeline /></div></div></section>}

    {page.steps && <section className="bg-black pb-24"><div className="container-x"><h2 className="h-section">How it flows</h2>
      <ol className="mt-12 grid gap-0 border-t border-[#2b2b2f] md:grid-cols-5">{page.steps.map((s, i) => (
        <li key={s} className="border-b border-[#2b2b2f] p-6 md:border-b-0 md:border-r md:last:border-r-0"><span className="font-mono text-mint">[{i + 1}]</span><p className="mt-3 text-xl">{s}</p></li>))}</ol></div></section>}

    {page.docTypes && <section className="bg-black pb-24"><div className="container-x"><h2 className="h-section">Supported <span className="grad-text">document types</span></h2>
      <div className="mt-12 grid border-l border-t border-[#2b2b2f] sm:grid-cols-2 lg:grid-cols-3">{page.docTypes.map((d) => (
        <div key={d} className="border-b border-r border-[#2b2b2f] p-8 text-xl"><span className="text-sky">[</span> {d} <span className="text-sky">]</span></div>))}</div>
      <p className="mt-6 text-[#8a8f98]">Not listed? Create a custom document type with any fields you need.</p></div></section>}

    <section className="bg-black pb-24"><div className="container-x"><h2 className="h-card">More in {label}</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{siblings.filter((s) => s.slug !== page.slug && !['privacy-policy', 'terms-of-use', 'subprocessors', 'contact'].includes(s.slug)).slice(0, 6).map((s) => (
        <Link key={s.slug} href={`${base}/${s.slug}`} className="group border border-[#2b2b2f] p-6 hover:border-sky"><Eyebrow className="text-[#8a8f98]">{s.kicker}</Eyebrow>
          <p className="mt-3 text-xl font-medium group-hover:text-sky">{s.title}</p><span className="mt-4 inline-flex items-center gap-2 text-sky">Open <Arrow /></span></Link>))}</div></div></section>

    <section className="bg-black pb-24"><div className="container-x"><h3 className="h-card">Related resources</h3>
      <div className="mt-8 grid gap-4 md:grid-cols-3">{related.map((r) => (<Link key={r.slug} href={`/resources/${r.slug}`} className="group relative min-h-[200px] border border-[#2b2b2f] bg-[radial-gradient(ellipse_at_80%_20%,#0b2d78,#02050f_70%)] p-6 hover:border-sky">
        <Eyebrow>{r.kicker}</Eyebrow><p className="mt-4 text-2xl">{r.title}</p><span className="absolute bottom-6 left-6 inline-flex items-center gap-2 text-sky">Read more <Arrow /></span></Link>))}</div></div></section>

    <section className="bg-black pb-28"><div className="container-x grid gap-14 lg:grid-cols-[0.6fr_1fr]"><h2 className="h-section !text-4xl md:!text-5xl">You have questions? We have answers.</h2><Faq items={faq} /></div></section>

    <section className="noise-navy py-24" id="get-started"><div className="container-x"><h2 className="h-section text-center !text-6xl lg:!text-[88px]">Get started</h2>
      <p className="mx-auto mt-6 max-w-2xl text-center text-xl">Take the next step and future-proof your operations with trusted, accurate data.</p>
      <div className="mx-auto mt-14 max-w-[1000px]"><LeadForm /></div>
      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row"><Btn href="/signup" v="light">Create an account</Btn><Btn href="/login" v="outline">Sign in</Btn></div></div></section>
  </>);
}
