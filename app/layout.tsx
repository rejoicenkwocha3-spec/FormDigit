import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: { default: 'FormDigit — Turn documents into trusted data', template: '%s | FormDigit' },
  description: 'FormDigit reads forms, invoices and scanned paperwork, checks the results with rules, and routes exceptions to people. Structured data out, retyping gone.',
  icons: { icon: '/logo.png' },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
