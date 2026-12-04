import { createFileRoute } from '@tanstack/react-router';
import { WorkspacePage } from '@/components/tavo/workspace';
import { workspaceOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/_authenticated/saved')({ loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), head: () => pageHead('Saved opportunities', 'Manage your TAVO saved opportunities privately.', true), component: () => <WorkspacePage view="saved"/> });
