import IndexPage from '@/components/IndexPage';
import { SOLUTIONS } from '@/lib/content';
export const metadata = { title: 'Solutions' };
export default function P() { return <IndexPage title="Built around the documents your team handles" kicker="Solutions" summary="See how FormDigit fits the paperwork in finance, insurance, healthcare, logistics and the public sector." base="/solutions" items={SOLUTIONS} />; }
