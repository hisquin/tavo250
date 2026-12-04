import { createFileRoute, notFound } from '@tanstack/react-router';
import { publicOptions } from '@/lib/tavo/queries';
import { pageHead, formatDate } from '@/lib/tavo/rules';
import { PageHeading } from '@/components/tavo/common';
export const Route = createFileRoute('/resources/$slug')({ loader: async ({ context, params }) => { const data = await context.queryClient.ensureQueryData(publicOptions); const article = data.content.find(a => a.kind === 'article' && a.slug === params.slug); if (!article) throw notFound(); return article; }, head: ({ loaderData }) => pageHead(loaderData?.title ?? 'Resource not found', 'Source-led business guidance from TAVO.'), component: ResourceDetail });
function ResourceDetail() { const a = Route.useLoaderData(); return <><PageHeading eyebrow="Resources & insights" title={a.title} description={`${a.editorial_owner} · ${formatDate(a.publication_date)}`}/><article className="section"><div className="container-tavo prose-tavo"><p className="whitespace-pre-wrap">{a.body}</p>{a.sources && <section><h2>Sources</h2><p className="whitespace-pre-wrap">{a.sources}</p></section>}</div></article></>; }
