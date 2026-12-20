import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { SOLUTIONS } from '@/lib/content';
export const generateStaticParams = () => SOLUTIONS.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { const p = SOLUTIONS.find((x) => x.slug === params.slug); return { title: p?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = SOLUTIONS.find((x) => x.slug === params.slug); if (!page) notFound();
  return <DetailPage page={page} base="/solutions" siblings={SOLUTIONS} label="Solutions" />;
}
