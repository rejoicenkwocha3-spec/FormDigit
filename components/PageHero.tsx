import Halftone from './Halftone';
import { Btn } from './ui';
export default function PageHero({ kicker, title, summary, cta = true }: { kicker: string; title: string; summary: string; cta?: boolean }) {
  return (
    <section className="relative isolate overflow-hidden"><div className="absolute inset-0 -z-10 opacity-80"><Halftone /><div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" /></div>
      <div className="container-x py-28 md:py-40">
        <p className="eyebrow text-[15px]"><span className="text-sky">[</span> {kicker} <span className="text-sky">]</span></p>
        <h1 className="h-section grad-text mt-8 max-w-4xl !text-5xl md:!text-[76px]">{title}</h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[#dfe6ee] md:text-2xl">{summary}</p>
        {cta && <div className="mt-10 flex flex-col gap-4 sm:flex-row"><Btn href="/signup">Get started</Btn><Btn href="/login" v="outline">Sign in</Btn></div>}
      </div></section>);
}
