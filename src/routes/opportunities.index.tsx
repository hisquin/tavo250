import { createFileRoute } from '@tanstack/react-router';
import { publicOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
import { Explore } from '@/components/tavo/explore';
import { LoadingContent } from '@/components/tavo/common';
export const Route = createFileRoute('/opportunities/')({ validateSearch: (search: Record<string, unknown>): { q?: string } => typeof search['q'] === 'string' ? { q: search['q'] } : {}, loader: ({context}) => context.queryClient.ensureQueryData(publicOptions), head: () => pageHead('Explore opportunities', 'Find source-attributed tenders, funding and commercial opportunities for businesses in Rwanda.'), pendingComponent: LoadingContent, component: Opportunities });
function Opportunities() { const search = Route.useSearch(); return <Explore initialQuery={search.q ?? ''}/>; }
