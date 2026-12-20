import { getCtx } from '@/lib/dash';
import { PageTitle } from '@/components/dashui';
import SettingsForm from '@/components/SettingsForm';
export default async function Settings() { const { profile, user } = await getCtx(); return (<><PageTitle title="Settings" sub="Account and processing preferences." /><SettingsForm profile={profile ?? { id: user.id }} email={user.email ?? ''} /></>); }
