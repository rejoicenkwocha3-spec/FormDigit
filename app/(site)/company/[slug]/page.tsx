import { notFound } from 'next/navigation';
import DetailPage from '@/components/DetailPage';
import PageHero from '@/components/PageHero';
import LeadForm from '@/components/LeadForm';
import { COMPANY } from '@/lib/content';
export const generateStaticParams = () => COMPANY.map((p) => ({ slug: p.slug }));
export function generateMetadata({ params }: { params: { slug: string } }) { return { title: COMPANY.find((x) => x.slug === params.slug)?.title }; }
export default function P({ params }: { params: { slug: string } }) {
  const page = COMPANY.find((x) => x.slug === params.slug); if (!page) notFound();
  if (page.slug === 'contact') return (<><PageHero kicker={page.kicker} title={page.title} summary={page.summary} cta={false} />
    <section className="noise-navy py-20"><div className="container-x max-w-[1000px]"><LeadForm /></div></section></>);
  return <DetailPage page={page} base="/company" siblings={COMPANY} label="Company" />;
}
