import IndexPage from '@/components/IndexPage';
import { RESOURCES } from '@/lib/content';
export const metadata = { title: 'Resources' };
export default function P() { return <IndexPage title="Learn how to get the most from your documents" kicker="Resources" summary="Guides, ideas and answers for teams adopting document automation." base="/resources" items={RESOURCES} />; }
