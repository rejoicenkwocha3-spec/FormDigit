import Halftone from '@/components/Halftone';
import { Logo } from '@/components/ui';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1fr]">
      <div className="flex flex-col px-6 py-8 md:px-16"><Logo /><div className="flex flex-1 items-center py-12">{children}</div></div>
      <div className="relative hidden overflow-hidden bg-black lg:block"><Halftone /><div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
        <p className="absolute bottom-16 left-12 right-12 text-4xl leading-tight tracking-tight">Documents in. <span className="grad-text">Trusted data out.</span></p></div>
    </div>);
}
