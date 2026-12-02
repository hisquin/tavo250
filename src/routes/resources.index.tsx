import { createFileRoute } from '@tanstack/react-router';
import { ResourcesPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
import { publicOptions } from '@/lib/tavo/queries';
export const Route = createFileRoute('/resources/')({loader:({context})=>context.queryClient.ensureQueryData(publicOptions),head:()=>pageHead('Resources and insights','Source-led business opportunity guides for SMEs in Rwanda.'),component:ResourcesPage});
