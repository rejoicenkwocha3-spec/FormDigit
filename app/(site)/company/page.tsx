import IndexPage from '@/components/IndexPage';
import { COMPANY } from '@/lib/content';
export const metadata = { title: 'Company' };
export default function P() { return <IndexPage title="The team and thinking behind FormDigit" kicker="Company" summary="We build document automation that shows its work." base="/company" items={COMPANY} />; }
