import Link from 'next/link';
import { Logo } from './ui';
import { PLATFORM, SOLUTIONS, RESOURCES } from '@/lib/content';
const col = (title: string, base: string, items: { slug: string; title: string }[]) => (
  <div>
    <p className="eyebrow text-sky">[ {title} ]</p>
    <ul className="mt-5 space-y-3">{items.map((i) => <li key={i.slug}><Link className="text-[17px] text-[#c9cdd4] hover:text-sky" href={`${base}/${i.slug}`}>{i.title}</Link></li>)}</ul>
  </div>);
export default function Footer() {
  return (
    <footer className="border-t border-[#2a2a2e] bg-black">
      <div className="container-x grid gap-14 py-16 md:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div><Logo /><p className="mt-6 max-w-xs text-[17px] leading-relaxed text-[#9ba0a8]">Turn forms, invoices and scanned paperwork into trusted, structured data.</p>
          <Link href="/signup" className="btn-primary mt-8">Get started</Link></div>
        {col('Platform', '/platform', PLATFORM.slice(0, 7))}
        {col('Solutions', '/solutions', SOLUTIONS)}
        {col('Resources', '/resources', RESOURCES)}
        <div>
          <p className="eyebrow text-sky">[ Company ]</p>
          <ul className="mt-5 space-y-3 text-[17px] text-[#c9cdd4]">
            <li><Link className="hover:text-sky" href="/company/about">About</Link></li>
            <li><Link className="hover:text-sky" href="/company/contact">Contact</Link></li>
            <li><Link className="hover:text-sky" href="/pricing">Pricing</Link></li>
            <li><Link className="hover:text-sky" href="/login">Sign in</Link></li>
            <li><Link className="hover:text-sky" href="/company/legal">Privacy and terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-3 border-t border-[#2a2a2e] py-6 text-[15px] text-[#7d828b] md:flex-row">
        <span>© {new Date().getFullYear()} FormDigit. All rights reserved.</span>
        <span className="flex gap-6"><Link href="/company/legal" className="hover:text-white">Privacy</Link><Link href="/company/legal" className="hover:text-white">Terms</Link></span>
      </div>
    </footer>);
}
