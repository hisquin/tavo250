import { createFileRoute } from '@tanstack/react-router';
import { WorkspacePage } from '@/components/tavo/workspace';
import { workspaceOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/_authenticated/settings')({ loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), head: () => pageHead('Alert preferences', 'Manage your TAVO alert preferences privately.', true), component: () => <WorkspacePage view="settings"/> });
