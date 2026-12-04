import { createFileRoute } from '@tanstack/react-router';
import { WorkspacePage } from '@/components/tavo/workspace';
import { workspaceOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/_authenticated/pipeline')({ loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), head: () => pageHead('Opportunity pipeline', 'Manage your TAVO opportunity pipeline privately.', true), component: () => <WorkspacePage view="pipeline"/> });
