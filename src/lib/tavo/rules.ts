export const PIPELINE_STAGES = ['Saved', 'Reviewing', 'Preparing', 'Submitted', 'Won', 'Unsuccessful', 'Archived'] as const;
export const SOURCE_STATUSES = ['Source identified', 'Source checked', 'Information reviewed', 'Verification incomplete', 'Requires rechecking'] as const;
export const CATEGORIES = [
  { slug: 'procurement', name: 'Procurement & tenders', short: 'Procurement', description: 'Become a supplier. Find public tenders, institutional contracts and procurement notices.' },
  { slug: 'funding', name: 'Grants & funding', short: 'Funding', description: 'Find support for your next stage. Explore business grants and growth programmes.' },
  { slug: 'commercial', name: 'Commercial opportunities', short: 'Commercial', description: 'Build your next business relationship. Discover private-sector RFQs and supply opportunities.' },
] as const;
export function opportunityStatus(opportunity: { status: string; closing_at: string | null }, now = new Date()) {
  if (opportunity.status === 'Closed') return 'Closed';
  if (!opportunity.closing_at) return 'Date not confirmed';
  const deadline = new Date(opportunity.closing_at).getTime();
  if (deadline <= now.getTime()) return 'Closed';
  if (deadline - now.getTime() <= 7 * 86400000) return 'Closing soon';
  return opportunity.status;
}
export function matchReasons(opportunity: { category: string; country: string; industry: string }, profile: { categories: string[]; country: string; industry: string }) {
  const reasons: string[] = [];
  if (profile.categories.includes(opportunity.category)) reasons.push('Matches your preferred category');
  if (profile.country === opportunity.country) reasons.push('Matches your country of interest');
  if (profile.industry && profile.industry.toLowerCase() === opportunity.industry.toLowerCase()) reasons.push('Matches your industry');
  return reasons;
}
export function formatDate(value: string | null) {
  return value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'Africa/Kigali' }) : 'Not specified by the source';
}
export function pageHead(title: string, description: string, privatePage = false) {
  return { meta: [{ title: `${title} — TAVO` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} — TAVO` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }, ...(privatePage ? [{ name: 'robots', content: 'noindex, nofollow' }] : [])] };
}
