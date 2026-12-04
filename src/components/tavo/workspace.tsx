import { useState, type FormEvent } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { workspaceOptions } from '@/lib/tavo/queries';
import { updateProfile, saveOpportunity } from '@/lib/tavo/data.functions';
import { CATEGORIES, PIPELINE_STAGES } from '@/lib/tavo/rules';
import { PageHeading, OpportunityCard } from './common';
import { WorkspaceNav } from './shell';

export function WorkspacePage({ view }: { view: 'dashboard' | 'saved' | 'pipeline' | 'onboarding' | 'settings' }) {
  const { data } = useSuspenseQuery(workspaceOptions);
  const titles = { dashboard: 'Your opportunity workspace', saved: 'Saved opportunities', pipeline: 'Your pipeline', onboarding: 'Business profile', settings: 'Alert preferences' };
  return <><PageHeading eyebrow="My workspace" title={titles[view]} description={data.profile.business_name || 'Your business, your next step.'}/><WorkspaceNav/><section className="section"><div className="container-tavo">
    {view === 'onboarding' || view === 'settings' ? <ProfileForm alertsOnly={view === 'settings'}/> : <>
      {view === 'dashboard' && <div className="mb-8 flex flex-wrap items-center gap-6"><p>{data.saved.length} saved opportunities</p><Button asChild variant="outline"><Link to="/onboarding">{data.profile.onboarded ? 'Edit business profile' : 'Complete business profile'}</Link></Button><Button asChild><Link to="/opportunities">Explore opportunities</Link></Button></div>}
      {data.saved.length === 0 ? <div className="empty-state"><h2>No saved opportunities yet</h2><p>Save a published opportunity to return to it here and organise your next steps.</p><Button asChild variant="outline"><Link to="/opportunities">Explore opportunities</Link></Button></div> : view === 'pipeline' ? <div className="pipeline-grid">{PIPELINE_STAGES.map(stage => <section className="pipeline-column" key={stage}><h2 className="text-lg">{stage}</h2>{data.saved.filter(s => s.stage === stage).map(s => <SavedEntry key={s.opportunity_id} item={s}/>)}</section>)}</div> : <div className="opportunity-list">{data.saved.map(s => <SavedEntry key={s.opportunity_id} item={s}/>)}</div>}
    </>}
  </div></section></>;
}
function ProfileForm({ alertsOnly }: { alertsOnly: boolean }) {
  const { data } = useSuspenseQuery(workspaceOptions);
  const [profile, setProfile] = useState(data.profile);
  const query = useQueryClient();
  const mutation = useMutation({ mutationFn: () => updateProfile({ data: { business_name: profile.business_name, country: profile.country, industry: profile.industry, business_type: profile.business_type, business_size: profile.business_size, activities: profile.activities, categories: profile.categories, geographic_interests: profile.geographic_interests, alerts_new: profile.alerts_new, alerts_deadlines: profile.alerts_deadlines, onboarded: alertsOnly ? profile.onboarded : true } }), onSuccess: () => query.invalidateQueries({ queryKey: workspaceOptions.queryKey }) });
  function submit(event: FormEvent) { event.preventDefault(); mutation.mutate(); }
  return <form onSubmit={submit} className="max-w-2xl">
    {!alertsOnly && <><div className="form-grid">{(['business_name', 'country', 'industry', 'business_type', 'business_size'] as const).map(key => <div className="field" key={key}><label htmlFor={key}>{key.replaceAll('_', ' ')}</label><input id={key} value={profile[key]} required={key === 'business_name' || key === 'country'} minLength={key === 'business_name' ? 2 : 1} maxLength={key === 'business_name' ? 200 : 100} onChange={e => setProfile({ ...profile, [key]: e.target.value })}/></div>)}</div><div className="field"><label htmlFor="activities">Business activities</label><textarea id="activities" value={profile.activities} maxLength={2000} onChange={e => setProfile({ ...profile, activities: e.target.value })}/></div><fieldset className="mb-6"><legend className="mb-3">Opportunity interests</legend>{CATEGORIES.map(c => <label key={c.slug} className="checkbox-row"><input type="checkbox" checked={profile.categories.includes(c.slug)} onChange={e => setProfile({ ...profile, categories: e.target.checked ? [...profile.categories, c.slug] : profile.categories.filter(v => v !== c.slug) })}/>{c.name}</label>)}</fieldset></>}
    {alertsOnly && <><p className="notice mb-6">Preferences are saved to your account. Email alerts are not yet being delivered.</p><label className="checkbox-row"><input type="checkbox" checked={profile.alerts_new} onChange={e => setProfile({ ...profile, alerts_new: e.target.checked })}/>New opportunities</label><label className="checkbox-row mb-6"><input type="checkbox" checked={profile.alerts_deadlines} onChange={e => setProfile({ ...profile, alerts_deadlines: e.target.checked })}/>Upcoming deadlines</label></>}
    {mutation.error && <p role="alert" className="form-error">{mutation.error.message}</p>}{mutation.isSuccess && <p role="status" className="form-success">Your preferences have been saved.</p>}
    <Button type="submit" disabled={mutation.isPending}>{mutation.isPending ? 'Saving…' : 'Save preferences'}</Button>
  </form>;
}
type SavedItem = Awaited<ReturnType<typeof import('@/lib/tavo/data.functions').readWorkspace>>['saved'][number];
function SavedEntry({ item }: { item: SavedItem }) {
  const [notes, setNotes] = useState(item.notes); const query = useQueryClient();
  const mutation = useMutation({ mutationFn: (changes: { stage?: typeof PIPELINE_STAGES[number]; notes?: string; remove?: boolean }) => saveOpportunity({ data: { id: item.opportunity_id, remove: changes.remove ?? false, ...changes } }), onSuccess: () => query.invalidateQueries({ queryKey: workspaceOptions.queryKey }) });
  return <div className="border-b border-border py-5">{item.opportunities ? <OpportunityCard opportunity={item.opportunities}/> : <p>Opportunity information is no longer publicly available.</p>}<div className="field mt-4"><label htmlFor={`stage-${item.opportunity_id}`}>Stage</label><select id={`stage-${item.opportunity_id}`} value={item.stage} disabled={mutation.isPending} onChange={e => { const stage = PIPELINE_STAGES.find(s => s === e.target.value); if (stage) mutation.mutate({ stage }); }}>{PIPELINE_STAGES.map(s => <option key={s}>{s}</option>)}</select></div><div className="field"><label htmlFor={`notes-${item.opportunity_id}`}>Private notes</label><textarea id={`notes-${item.opportunity_id}`} value={notes} maxLength={10000} onChange={e => setNotes(e.target.value)}/></div><div className="flex gap-3"><Button variant="outline" disabled={mutation.isPending} onClick={() => mutation.mutate({ notes })}>Save notes</Button><Button variant="ghost" disabled={mutation.isPending} onClick={() => mutation.mutate({ remove: true })}>Remove from saved</Button></div>{mutation.error && <p role="alert" className="form-error">{mutation.error.message}</p>}</div>;
}
