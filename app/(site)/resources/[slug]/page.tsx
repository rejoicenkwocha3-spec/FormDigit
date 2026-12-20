import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import { RESOURCES } from '@/lib/content';
export const generateStaticParams = () => RESOURCES.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { const p = RESOURCES.find((x) => x.slug === params.slug); return { title: p?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = RESOURCES.find((x) => x.slug === params.slug); if (!page) notFound();
  return <DetailPage page={page} base="/resources" siblings={RESOURCES} label="Resources" />;
}
