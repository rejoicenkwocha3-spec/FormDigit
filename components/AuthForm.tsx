'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';

type Mode = 'login' | 'signup' | 'forgot' | 'reset';
const copy: Record<Mode, { h: string; sub: string; btn: string }> = {
  login: { h: 'Sign in', sub: 'Welcome back. Pick up where you left off.', btn: 'Sign in' },
  signup: { h: 'Get started', sub: 'Create your account and process your first 10 documents free.', btn: 'Create account' },
  forgot: { h: 'Reset your password', sub: 'Enter your email and we will send a reset link.', btn: 'Send reset link' },
  reset: { h: 'Choose a new password', sub: 'Use at least 8 characters.', btn: 'Update password' },
};
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(''); const [info, setInfo] = useState('');
  const c = copy[mode];
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(''); setInfo(''); setBusy(true);
    const f = new FormData(e.currentTarget); const email = String(f.get('email') || ''); const password = String(f.get('password') || '');
    const sb = supabaseBrowser(); const origin = window.location.origin;
    try {
      if (mode === 'login') {
        const { error } = await sb.auth.signInWithPassword({ email, password });
        if (error) throw error; router.replace(sp.get('next') || '/dashboard'); router.refresh();
      } else if (mode === 'signup') {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { data, error } = await sb.auth.signUp({ email, password, options: { emailRedirectTo: `${origin}/auth/callback?next=/dashboard/billing`, data: { full_name: String(f.get('name') || ''), company: String(f.get('company') || '') } } });
        if (error) throw error;
        if (data.session) { router.replace(sp.get('plan') ? '/dashboard/billing' : '/dashboard'); router.refresh(); }
        else setInfo('Check your email for a confirmation link to finish creating your account.');
      } else if (mode === 'forgot') {
        const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error; setInfo('If that email has an account, a reset link is on its way.');
      } else {
        if (password.length < 8) throw new Error('Password must be at least 8 characters.');
        const { error } = await sb.auth.updateUser({ password }); if (error) throw error;
        setInfo('Password updated. Redirecting…'); setTimeout(() => router.replace('/dashboard'), 900);
      }
    } catch (x: any) { setErr(x?.message || 'Something went wrong.'); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="w-full max-w-[460px]">
      <h1 className="text-5xl font-medium tracking-tightest">{c.h}</h1><p className="mt-4 text-lg text-[#b4b8c0]">{c.sub}</p>
      <div className="mt-10 grid gap-4">
        {mode === 'signup' && <><input className="field !py-4" name="name" placeholder="Full name" required /><input className="field !py-4" name="company" placeholder="Company (optional)" /></>}
        {mode !== 'reset' && <input className="field !py-4" type="email" name="email" placeholder="Email" required autoComplete="email" />}
        {mode !== 'forgot' && <input className="field !py-4" type="password" name="password" placeholder={mode === 'reset' ? 'New password' : 'Password'} required minLength={mode === 'login' ? 1 : 8} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />}
      </div>
      {err && <p role="alert" className="mt-4 border border-red-500/50 bg-red-950/40 p-3 text-red-300">{err}</p>}
      {info && <p className="mt-4 border border-mint/50 bg-[#04201f] p-3 text-mint">{info}</p>}
      <button disabled={busy} className="btn-primary mt-6 w-full disabled:opacity-60">{busy ? 'Please wait…' : c.btn}<span>→</span></button>
      <div className="mt-8 space-y-2 text-[17px] text-[#9ba0a8]">
        {mode === 'login' && <><p><Link className="text-sky hover:underline" href="/forgot-password">Forgot your password?</Link></p><p>New here? <Link className="text-sky hover:underline" href="/signup">Get started</Link></p></>}
        {mode === 'signup' && <p>Already have an account? <Link className="text-sky hover:underline" href="/login">Sign in</Link></p>}
        {(mode === 'forgot' || mode === 'reset') && <p><Link className="text-sky hover:underline" href="/login">Back to sign in</Link></p>}
      </div>
    </form>);
}
