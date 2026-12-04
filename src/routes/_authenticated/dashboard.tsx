import { createFileRoute } from '@tanstack/react-router';
import { WorkspacePage } from '@/components/tavo/workspace';
import { workspaceOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/_authenticated/dashboard')({ loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), head: () => pageHead('Workspace overview', 'Manage your TAVO workspace overview privately.', true), component: () => <WorkspacePage view="dashboard"/> });
