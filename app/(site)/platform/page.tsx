import IndexPage from '@/components/IndexPage';
import { PLATFORM } from '@/lib/content';
export const metadata = { title: 'Platform' };
export default function P() { return <IndexPage title="One pipeline from paper to trusted data" kicker="Platform" summary="Capture, classify, extract, review, validate and export in a single connected workflow." base="/platform" items={PLATFORM} />; }
