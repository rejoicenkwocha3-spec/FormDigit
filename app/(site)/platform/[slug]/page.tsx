import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { PLATFORM } from '@/lib/content';
export const generateStaticParams = () => PLATFORM.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { const p = PLATFORM.find((x) => x.slug === params.slug); return { title: p?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = PLATFORM.find((x) => x.slug === params.slug); if (!page) notFound();
  return <DetailPage page={page} base="/platform" siblings={PLATFORM} label="Platform" />;
}
