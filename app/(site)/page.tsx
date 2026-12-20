import Link from 'next/link';
import Halftone from '@/components/Halftone';
import Carousel, { type Slide } from '@/components/Carousel';
import Pipeline from '@/components/Pipeline';
import ScenarioCarousel from '@/components/ScenarioCarousel';
import Faq from '@/components/Faq';
import LeadForm from '@/components/LeadForm';
import PricingCards from '@/components/PricingCards';
import { Btn, Eyebrow, Brackets, Arrow } from '@/components/ui';
import { FAQ, PLATFORM, SOLUTIONS } from '@/lib/content';

const slides: Slide[] = [
  { tag: 'GUIDE', title: 'Start in ten minutes: define a document type, upload a file, review the result.', href: '/resources/guides', cta: 'Read the guide', tone: 'dark' },
  { tag: 'PRODUCT', title: 'Rules, not guesses: totals and tax are now verified by code on every invoice.', href: '/platform/validation', cta: 'See validation', tone: 'blue' },
  { tag: 'BLOG', title: 'Why paper forms still matter, and how handwriting extraction really works.', href: '/resources/blog', cta: 'Read the blog', tone: 'mint' },
  { tag: 'PRODUCT', title: 'A review queue built for speed: the original file beside every extracted field.', href: '/platform/human-in-the-loop', cta: 'Explore review', tone: 'violet' },
  { tag: 'SOLUTION', title: 'Accounts payable teams: from supplier PDF to approved record with no retyping.', href: '/solutions/accounts-payable', cta: 'See the workflow', tone: 'blue' },
];
const caps = [
  ['Capture', 'Upload PDFs, photos and scans from any device.', '/platform/capture'],
  ['Classification', 'Know what every document is before reading it.', '/platform/classification'],
  ['Extraction', 'Printed and handwritten text into structured fields.', '/platform/extraction'],
  ['Human review', 'People confirm only what the system is unsure about.', '/platform/human-in-the-loop'],
  ['Validation', 'Deterministic checks, including arithmetic.', '/platform/validation'],
  ['Export', 'Clean JSON and CSV for the systems you already use.', '/platform/export'],
];
const Icon = ({ i }: { i: number }) => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="#fff" strokeWidth="2" aria-hidden>
    {[<g key="0"><path d="M10 38v8h36v-8M28 8v28M16 20l12-12 12 12" /></g>, <g key="1"><rect x="8" y="10" width="18" height="18" /><rect x="30" y="10" width="18" height="18" /><rect x="8" y="32" width="40" height="14" /></g>,
      <g key="2"><path d="M12 6h24l8 8v36H12z" /><path d="M18 24h20M18 32h20M18 40h12" /></g>, <g key="3"><circle cx="28" cy="18" r="9" /><path d="M10 48c2-11 10-16 18-16s16 5 18 16" /></g>,
      <g key="4"><path d="M10 28l12 12 24-26" /><rect x="6" y="6" width="44" height="44" /></g>, <g key="5"><path d="M12 8h32v40H12zM20 20h16M20 28h16M20 36h8" /><path d="M44 36l8 8-8 8" /></g>][i]}</svg>);

export default function Home() {
  return (<>
    {/* 1. Hero */}
    <section className="relative isolate overflow-hidden bg-black">
      <div className="absolute inset-0 -z-10"><Halftone /><div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent" /><div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,.78)_0%,rgba(0,0,0,.35)_45%,transparent_70%)]" /></div>
      <div className="container-x flex min-h-[calc(100vh-84px)] flex-col items-center justify-center py-24 text-center">
        <p className="eyebrow text-[17px] font-semibold tracking-[0.12em]">FORMDIGIT · INTELLIGENT DOCUMENT PROCESSING</p>
        <h1 className="h-display grad-text mt-10 max-w-[1100px]">Turn forms and paperwork into trusted data</h1>
        <p className="mt-10 max-w-3xl text-xl leading-relaxed text-[#e6edf5] md:text-[26px] md:leading-[1.45]">FormDigit reads invoices, applications and scanned documents, checks every result with rules, and sends only the uncertain cases to a person. Structured data out. Retyping gone.</p>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row"><Btn href="/signup" v="primary">Get started</Btn><Btn href="/login" v="outline" className="bg-black/40">Sign in</Btn></div>
      </div>
    </section>

    {/* 2. News carousel */}
    <section className="bg-black pb-24 pt-10"><Carousel slides={slides} /></section>

    {/* 3. Capabilities grid */}
    <section className="bg-black py-24">
      <div className="container-x">
        <h2 className="h-section mx-auto max-w-5xl text-center">Built for accuracy at every step of <span className="grad-text">document processing</span></h2>
        <p className="mt-16 text-center text-2xl"><span className="text-sky">[</span>SIX<span className="text-sky">]</span> capabilities, one connected pipeline</p>
        <div className="mt-12 grid border border-[#2b2b2f] md:grid-cols-2 lg:grid-cols-3">
          {caps.map(([t, d, h], i) => (
            <Link key={t} href={h} className="group border-[#2b2b2f] p-10 text-center transition-colors hover:bg-[#08121c] md:border-b md:[&:nth-child(2n)]:border-l lg:[&:nth-child(3n+2)]:border-l lg:[&:nth-child(3n)]:border-l lg:[&:nth-child(n+4)]:border-b-0 lg:[&:nth-child(-n+3)]:border-b">
              <div className="flex justify-center"><Icon i={i} /></div>
              <div className="mx-auto my-6 h-px w-56 bg-sky" />
              <p className="eyebrow text-[20px] normal-case tracking-normal"><span className="text-sky">[</span>{t}<span className="text-sky">]</span></p>
              <p className="mx-auto mt-4 max-w-xs text-[18px] leading-snug text-[#c9cdd4]">{d}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sky opacity-0 transition-opacity group-hover:opacity-100">Learn more <Arrow /></span>
            </Link>))}
        </div>
        <div className="mt-16 flex justify-center"><Btn href="/platform">Explore the platform</Btn></div>
      </div>
    </section>

    {/* 4. Pipeline */}
    <section className="bg-black py-24">
      <div className="container-x">
        <h2 className="h-section mx-auto max-w-5xl text-center">Streamline workflows. Reduce errors. Accelerate outcomes.</h2>
        <p className="h-section grad-text mx-auto mt-6 max-w-5xl text-center">So your team can focus on what really matters.</p>
        <div className="mt-16"><Pipeline /></div>
      </div>
    </section>

    {/* 5. Scenarios on teal */}
    <section className="noise-teal py-24">
      <div className="container-x"><ScenarioCarousel /></div>
    </section>

    {/* 6a. Benefits */}
    <section className="bg-black py-28"><div className="container-x">
      <h2 className="h-section max-w-5xl">Transform manual, siloed processes into <span className="grad-text">automation at scale.</span></h2>
      <div className="mt-16 grid border-t border-[#2b2b2f] md:grid-cols-3">
        {[['Faster path to decision and action', 'Data arrives structured and checked, so the next step in your process can start immediately.'], ['Fewer errors, fewer reworks', 'Rules catch wrong totals and malformed values before they reach downstream systems.'], ['Visible, measurable results', 'Automation rate, review load and usage come from your own processing data.']].map(([t, d], i) => (
          <div key={t} className="border-b border-[#2b2b2f] p-10 md:border-b-0 md:border-r md:last:border-r-0"><p className="font-mono text-sky">[0{i + 1}]</p><h3 className="h-card mt-6">{t}</h3><p className="mt-4 text-lg leading-relaxed text-[#b4b8c0]">{d}</p></div>))}</div></div></section>

    {/* 6. Industries */}
    <section className="bg-black py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-2">
          <h2 className="h-section">Teams that live in paperwork can use FormDigit to automate processes and modernise operations.</h2>
          <h2 className="h-section text-sky">From finance to the public sector, document-heavy work is where the biggest gains are.</h2>
        </div>
        <Brackets className="mt-20 px-12 py-14 md:px-20">
          <div className="grid gap-x-16 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {SOLUTIONS.slice(0, 9).map((s) => (
              <Link key={s.slug} href={`/solutions/${s.slug}`} className="group block border-b border-[#2b2b2f] pb-6">
                <p className="text-2xl font-medium group-hover:text-sky">{s.title}</p>
                <p className="mt-3 text-[17px] leading-snug text-[#a6abb3]">{s.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sky">See the workflow <Arrow /></span>
              </Link>))}
          </div>
        </Brackets>
      </div>
    </section>

    {/* 7. Model-first feature */}
    <section className="bg-black py-16">
      <div className="container-x grid items-stretch gap-10 lg:grid-cols-[1fr_0.8fr]">
        <div className="flex flex-col justify-center">
          <h2 className="h-section"><span className="text-violet">Model-first extraction, rule-first checking</span>, with a person in charge.</h2>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-[#d4d8de]">A multimodal model reads each page. Deterministic code verifies the numbers. Your reviewers resolve what is left. You get the accuracy of automation with the control of a manual process.</p>
          <div className="mt-10"><Btn href="/platform/extraction" v="light">How extraction works</Btn></div>
        </div>
        <div className="noise-violet min-h-[420px] p-10 text-black">
          <p className="text-3xl font-bold tracking-tight">FORMDIGIT</p><div className="dashed-rule my-6" />
          <p className="text-3xl leading-snug md:text-[34px]">“Every document is read, scored and checked. Uncertain results never slip through silently.”</p>
          <div className="dashed-rule mt-16" /><p className="mt-5 text-lg">Our design principle</p>
        </div>
      </div>
    </section>

    {/* 8. Deep dive alternating */}
    <section className="bg-black py-28">
      <div className="container-x space-y-28">
        {PLATFORM.slice(1, 5).map((p, i) => (
          <div key={p.slug} className={`grid items-center gap-14 lg:grid-cols-2 ${i % 2 ? 'lg:[&>div:first-child]:order-2' : ''}`}>
            <div><Eyebrow className="text-[#9ba0a8]">{p.kicker}</Eyebrow><h3 className="h-section mt-5 !text-5xl">{p.title}</h3><p className="mt-6 max-w-xl text-xl leading-relaxed text-[#c9cdd4]">{p.summary}</p>
              <Link href={`/platform/${p.slug}`} className="mt-8 inline-flex items-center gap-2 text-xl text-sky">Learn more <Arrow /></Link></div>
            <div className="border border-[#2b2b2f] bg-[#07090d] p-8">{p.points.map((pt) => (<div key={pt.t} className="border-b border-[#222a33] py-5 last:border-0"><p className="text-xl font-medium text-white">{pt.t}</p><p className="mt-2 text-[#a6abb3]">{pt.d}</p></div>))}</div>
          </div>))}
      </div>
    </section>

    {/* 9. Pricing */}
    <section className="border-t border-[#1d1d21] bg-black py-28">
      <div className="container-x"><h2 className="h-section text-center">Simple plans that grow with <span className="grad-text">your volume</span></h2>
        <p className="mx-auto mt-6 max-w-2xl text-center text-xl text-[#b4b8c0]">Pick the document volume that fits. Upgrade whenever you need more.</p>
        <div className="mt-16"><PricingCards /></div></div>
    </section>

    {/* 10. FAQ */}
    <section className="bg-black py-24"><div className="container-x grid gap-14 lg:grid-cols-[0.6fr_1fr]">
      <h2 className="h-section">Questions, answered</h2><Faq items={FAQ} /></div></section>

    {/* 10b. Resources carousel */}
    <section className="bg-black pb-24"><div className="container-x"><div className="mb-10 flex items-end justify-between"><h2 className="h-section !text-4xl md:!text-5xl">Learn more</h2><Link href="/resources" className="text-xl text-sky">All resources →</Link></div></div><Carousel slides={slides.slice(0, 3)} /></section>

    {/* 11. Get started */}
    <section className="noise-navy py-28" id="get-started">
      <div className="container-x"><h2 className="h-section text-center !text-6xl lg:!text-[92px]">Get started</h2>
        <p className="mx-auto mt-8 max-w-2xl text-center text-xl">Take the next step and future-proof your operations with trusted, accurate data.</p>
        <div className="mx-auto mt-16 max-w-[1000px] bg-white p-0"><div className="p-0"><LeadForm /></div></div>
        <p className="mt-10 text-center text-lg">Prefer to try it yourself? <Link href="/signup" className="text-sky underline">Create a free account</Link></p></div>
    </section>
  </>);
}
