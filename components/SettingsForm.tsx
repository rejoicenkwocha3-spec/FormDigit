'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabaseBrowser } from '@/lib/supabase/client';
export default function SettingsForm({ profile, email }: { profile: any; email: string }) {
  const router = useRouter(); const [msg, setMsg] = useState(''); const [err, setErr] = useState('');
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(''); setErr(''); const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().from('profiles').update({ full_name: String(f.get('name')), company: String(f.get('company')), review_threshold: Number(f.get('threshold')) }).eq('id', profile.id);
    if (error) setErr(error.message); else { setMsg('Profile saved.'); router.refresh(); }
  }
  async function pw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(''); setErr(''); const p = String(new FormData(e.currentTarget).get('password'));
    if (p.length < 8) return setErr('Password must be at least 8 characters.');
    const { error } = await supabaseBrowser().auth.updateUser({ password: p }); if (error) setErr(error.message); else { setMsg('Password changed.'); (e.target as HTMLFormElement).reset(); }
  }
  async function wipe() {
    if (!confirm('Delete ALL your documents and files? This cannot be undone.')) return;
    const sb = supabaseBrowser(); const { data } = await sb.from('documents').select('storage_path'); if (data?.length) await sb.storage.from('documents').remove(data.map((d) => d.storage_path));
    await sb.from('documents').delete().eq('user_id', profile.id); setMsg('All documents deleted.'); router.refresh();
  }
  return (<div className="grid gap-6 lg:grid-cols-2">
    {(msg || err) && <p className={`lg:col-span-2 border p-3 ${err ? 'border-red-500/50 text-red-300' : 'border-mint/50 text-mint'}`}>{err || msg}</p>}
    <form onSubmit={save} className="dash-card grid gap-3"><p className="text-xl">Profile</p>
      <label className="text-sm text-[#9ba0a8]">Email<input disabled value={email} className="dash-input mt-1 opacity-60" /></label>
      <label className="text-sm text-[#9ba0a8]">Full name<input name="name" defaultValue={profile?.full_name ?? ''} className="dash-input mt-1" /></label>
      <label className="text-sm text-[#9ba0a8]">Company<input name="company" defaultValue={profile?.company ?? ''} className="dash-input mt-1" /></label>
      <label className="text-sm text-[#9ba0a8]">Review threshold (documents below this confidence go to review)<select name="threshold" defaultValue={String(profile?.review_threshold ?? 0.85)} className="dash-input mt-1">{['0.7', '0.8', '0.85', '0.9', '0.95'].map((t) => <option key={t} value={t}>{Math.round(Number(t) * 100)}%</option>)}</select></label>
      <button className="btn-primary !w-fit !py-3">Save</button></form>
    <div className="grid content-start gap-6"><form onSubmit={pw} className="dash-card grid gap-3"><p className="text-xl">Password</p><input type="password" name="password" placeholder="New password" className="dash-input" /><button className="btn-outline !w-fit !py-3">Change password</button></form>
      <div className="dash-card"><p className="text-xl">Data</p><p className="mt-2 text-sm text-[#9ba0a8]">Permanently remove every document and file you have uploaded.</p><button onClick={wipe} className="mt-4 border border-red-500/60 px-4 py-2 text-red-400 hover:bg-red-950/40">Delete all documents</button></div></div></div>);
}
