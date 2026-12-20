export type PlanId = 'trial' | 'starter' | 'professional' | 'business';
export interface Plan {
  id: PlanId; name: string; price: number; docs: number; seats: string; blurb: string;
  features: string[]; link?: string; highlight?: boolean;
}
// Prices ($47 / $57 / $97) come from the product owner. Document limits and
// feature split are product decisions that can be changed here in one place.
export const PLANS: Plan[] = [
  { id: 'starter', name: 'Starter', price: 47, docs: 150, seats: '1 seat',
    blurb: 'For individuals and small teams digitising forms for the first time.',
    features: ['150 documents / month', 'Classification and extraction', 'Review queue with edit & approve', 'JSON and CSV export', '5 custom document types', 'Email support'],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER },
  { id: 'professional', name: 'Professional', price: 57, docs: 600, seats: '5 seats',
    blurb: 'For teams running document-heavy workflows every day.',
    features: ['600 documents / month', 'Everything in Starter', 'Validation rules engine', 'Unlimited custom document types', 'Analytics and accuracy reporting', 'Priority support'],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PROFESSIONAL, highlight: true },
  { id: 'business', name: 'Business', price: 97, docs: 2500, seats: '15 seats',
    blurb: 'For operations that need volume, controls and fast turnaround.',
    features: ['2,500 documents / month', 'Everything in Professional', 'Confidence-threshold routing', 'Audit log and data retention controls', 'Bulk upload', 'Dedicated onboarding'],
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS },
];
export const TRIAL_DOCS = 10;
export const planDocs = (id: string | null | undefined) =>
  PLANS.find((p) => p.id === id)?.docs ?? TRIAL_DOCS;
export const planName = (id: string | null | undefined) =>
  PLANS.find((p) => p.id === id)?.name ?? 'Free trial';
