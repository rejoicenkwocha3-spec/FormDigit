import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';
const schema = z.object({ first_name: z.string().min(1).max(100), last_name: z.string().min(1).max(100), email: z.string().email().max(200),
  phone: z.string().max(50).optional().default(''), company: z.string().min(1).max(200), industry: z.string().max(100).optional().default(''),
  message: z.string().max(4000).optional().default(''), consent: z.any().optional() });
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please complete all required fields with valid values.' }, { status: 400 });
  const { consent, ...d } = parsed.data;
  // Anonymous insert is allowed by an RLS policy (insert only); nobody can read leads with the anon key.
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await sb.from('leads').insert({ ...d, marketing_consent: !!consent });
  if (error) return NextResponse.json({ error: 'We could not save your request right now. Please try again shortly.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
