import Link from 'next/link';
export const Arrow = ({ className = '' }: { className?: string }) => (
  <svg className={className} width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 10h13M11 5l5 5-5 5" /></svg>
);
export function Btn({ href, children, v = 'primary', className = '' }: { href: string; children: React.ReactNode; v?: 'primary' | 'outline' | 'mint' | 'light'; className?: string }) {
  return <Link href={href} className={`btn-${v} ${className}`}>{children}<Arrow /></Link>;
}
export const Eyebrow = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <span className={`eyebrow ${className}`}><span className="text-sky">[</span> {children} <span className="text-sky">]</span></span>
);
export const Logo = ({ className = 'h-9' }: { className?: string }) => (
  <Link href="/" className="flex items-center gap-3" aria-label="FormDigit home">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/logo.png" alt="" className={`${className} w-auto`} />
    <span className="text-[26px] font-semibold tracking-tight">FormDigit</span>
  </Link>
);
export const Brackets = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`brackets ${className}`}><i className="corner-tl" style={{ maskImage: 'linear-gradient(#000 0 0) top/100% 20px no-repeat, linear-gradient(#000 0 0) left/3px 100% no-repeat' }} /><i className="corner-tr" />{children}</div>
);
