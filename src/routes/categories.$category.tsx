import { createFileRoute, notFound } from '@tanstack/react-router';
import { publicOptions } from '@/lib/tavo/queries';
import { CATEGORIES, pageHead } from '@/lib/tavo/rules';
import { Explore } from '@/components/tavo/explore';
import { LoadingContent } from '@/components/tavo/common';
export const Route = createFileRoute('/categories/$category')({ loader: ({context,params}) => { if (!CATEGORIES.some(c => c.slug === params.category)) throw notFound(); return context.queryClient.ensureQueryData(publicOptions); }, head: ({params}) => pageHead(CATEGORIES.find(c => c.slug === params.category)?.name ?? 'Category unavailable', 'Explore source-attributed business opportunities and requirements in Rwanda.'), pendingComponent: LoadingContent, component: Category });
function Category() { const {category} = Route.useParams(); return <Explore category={category}/>; }
