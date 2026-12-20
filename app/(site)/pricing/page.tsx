import PageHero from '@/components/PageHero';
import PricingCards from '@/components/PricingCards';
import Faq from '@/components/Faq';
import { FAQ } from '@/lib/content';
export const metadata = { title: 'Pricing' };
export default function Pricing() {
  return (<><PageHero kicker="Pricing" title="Plans for every volume of paperwork" summary="Pick the monthly document allowance that fits your team. Payments are handled securely by Stripe." cta={false} />
    <section className="bg-black pb-24"><div className="container-x"><PricingCards />
      <p className="mt-8 text-center text-[#8a8f98]">Every new account includes a free trial of 10 documents. Your plan is applied after Stripe confirms payment.</p></div></section>
    <section className="bg-black pb-28"><div className="container-x grid gap-14 lg:grid-cols-[0.6fr_1fr]"><h2 className="h-section">Pricing questions</h2><Faq items={FAQ} /></div></section></>);
}
