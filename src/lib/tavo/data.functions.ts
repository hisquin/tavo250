import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

export const readPublic = createServerFn({ method: 'GET' }).handler(async () => {
  const url = process.env['SUPABASE_URL'];
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  if (!url || !key) throw new Error('Opportunity service is unavailable. Please try again.');
  const client = createClient<Database>(url, key, { auth: { persistSession: false, autoRefreshToken: false }, global: { fetch: (input, init) => { const headers = new Headers(init?.headers); if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization'); headers.set('apikey', key); return fetch(input, { ...init, headers }); } } });
  const [opportunities, content, settings] = await Promise.all([
    client.from('opportunities').select('*').eq('published', true).eq('archived', false).order('created_at', { ascending: false }).limit(500),
    client.from('editorial_content').select('*').eq('published', true).order('publication_date', { ascending: false }).limit(100),
    client.from('platform_settings').select('*').limit(20),
  ]);
  for (const response of [opportunities, content, settings]) if (response.error) throw new Error(response.error.message);
  return { opportunities: opportunities.data ?? [], content: content.data ?? [], settings: settings.data ?? [] };
});
export const readWorkspace = createServerFn({ method: 'GET' }).middleware([requireSupabaseAuth]).handler(async ({ context }) => {
  const [profile, saved, role] = await Promise.all([
    context.supabase.from('profiles').select('*').eq('id', context.userId).single(),
    context.supabase.from('saved_opportunities').select('*, opportunities(*)').eq('user_id', context.userId).order('created_at', { ascending: false }).limit(500),
    context.supabase.rpc('has_role', { _user_id: context.userId, _role: 'admin' }),
  ]);
  if (profile.error) throw new Error(profile.error.message);
  if (saved.error) throw new Error(saved.error.message);
  return { profile: profile.data, saved: saved.data ?? [], isAdmin: role.data === true };
});
export const saveOpportunity = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.string().uuid(), remove: z.boolean().default(false), notes: z.string().max(10000).optional(), stage: z.enum(['Saved','Reviewing','Preparing','Submitted','Won','Unsuccessful','Archived']).optional() })).handler(async ({ data, context }) => {
  const query = data.remove ? context.supabase.from('saved_opportunities').delete().eq('user_id', context.userId).eq('opportunity_id', data.id) : context.supabase.from('saved_opportunities').upsert({ user_id: context.userId, opportunity_id: data.id, ...(data.notes !== undefined ? { notes: data.notes } : {}), ...(data.stage ? { stage: data.stage } : {}), updated_at: new Date().toISOString() });
  const result = await query; if (result.error) throw new Error(result.error.message); return { success: true };
});
export const updateProfile = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ business_name: z.string().min(2).max(200), country: z.string().min(1), industry: z.string().max(100), business_type: z.string().max(100), business_size: z.string().max(100), activities: z.string().max(2000), categories: z.array(z.string()).max(10), geographic_interests: z.array(z.string()).max(20), alerts_new: z.boolean(), alerts_deadlines: z.boolean(), onboarded: z.boolean() })).handler(async ({ data, context }) => {
  const result = await context.supabase.from('profiles').update({ ...data, updated_at: new Date().toISOString() }).eq('id', context.userId); if (result.error) throw new Error(result.error.message); return { success: true };
});
export const reportCorrection = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.string().uuid(), message: z.string().min(6).max(2000) })).handler(async ({ data, context }) => { const result = await context.supabase.from('correction_reports').insert({ user_id: context.userId, opportunity_id: data.id, message: data.message }); if (result.error) throw new Error(result.error.message); return { success: true }; });
export type Opportunity = Database['public']['Tables']['opportunities']['Row'];
