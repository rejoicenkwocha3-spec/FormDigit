'use client';
import { useState } from 'react';
export default function LeadForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle'); const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState('sending');
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const r = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { setState('ok'); (e.target as HTMLFormElement).reset(); } else { setState('err'); setMsg(j.error || 'Something went wrong. Please try again.'); }
  }
  if (state === 'ok') return <div className="bg-white p-10 text-center text-black"><p className="text-3xl font-medium">Thank you.</p><p className="mt-3 text-lg">We have your details and will be in touch shortly.</p></div>;
  return (
    <form onSubmit={submit} className="grid gap-4 bg-white p-6 text-black md:p-12">
      <div className="grid gap-4 md:grid-cols-2"><input className="field" name="first_name" placeholder="First name*" required /><input className="field" name="last_name" placeholder="Last name*" required /></div>
      <div className="grid gap-4 md:grid-cols-2"><input className="field" type="email" name="email" placeholder="Email*" required /><input className="field" name="phone" placeholder="Phone number" /></div>
      <div className="grid gap-4 md:grid-cols-2"><input className="field" name="company" placeholder="Company name*" required />
        <select className="field" name="industry" required defaultValue=""><option value="" disabled>Industry*</option>{['Financial services', 'Insurance', 'Healthcare', 'Logistics', 'Government', 'Other'].map((x) => <option key={x}>{x}</option>)}</select></div>
      <textarea className="field min-h-36" name="message" placeholder="Tell us about your documents" />
      <label className="flex items-start gap-3 text-lg"><input type="checkbox" name="consent" className="mt-1.5 h-5 w-5" />I would like to receive email updates from FormDigit.</label>
      {state === 'err' && <p className="text-red-700">{msg}</p>}
      <button disabled={state === 'sending'} className="mx-auto mt-2 w-full bg-[#0a14d8] px-14 py-5 text-lg font-medium text-white hover:bg-black md:w-auto">{state === 'sending' ? 'Sending…' : 'Submit'}</button>
    </form>);
}
