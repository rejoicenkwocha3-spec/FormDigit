import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabaseAdmin } from '@/lib/supabase/server';
export const dynamic = 'force-dynamic';

const PLAN_BY_AMOUNT: Record<number, string> = { 4700: 'starter', 5700: 'professional', 9700: 'business' };

function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = parts.t; const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !sigs.length || Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return sigs.some((s) => s.length === expected.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET; const admin = supabaseAdmin();
  if (!secret || !admin) return NextResponse.json({ error: 'Webhook not configured.' }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get('stripe-signature'), secret)) return NextResponse.json({ error: 'Invalid signature.' }, { status: 400 });
  const event = JSON.parse(raw);
  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const s = event.data.object;
    if (s.payment_status !== 'paid') return NextResponse.json({ received: true });
    const plan = PLAN_BY_AMOUNT[s.amount_total as number];
    const userId = s.client_reference_id as string | null;
    await admin.from('payments').upsert({ user_id: userId, stripe_session_id: s.id, amount_total: s.amount_total, currency: s.currency, plan: plan ?? null, email: s.customer_details?.email ?? null }, { onConflict: 'stripe_session_id' });
    if (userId && plan) {
      await admin.from('profiles').update({ plan, stripe_customer_id: s.customer ?? null, plan_updated_at: new Date().toISOString() }).eq('id', userId);
      await admin.from('notifications').insert({ user_id: userId, title: 'Plan upgraded', body: `Your ${plan} plan is now active. Thank you!` });
    }
  }
  return NextResponse.json({ received: true });
}
