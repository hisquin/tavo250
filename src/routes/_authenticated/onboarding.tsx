import { createFileRoute } from '@tanstack/react-router';
import { WorkspacePage } from '@/components/tavo/workspace';
import { workspaceOptions } from '@/lib/tavo/queries';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/_authenticated/onboarding')({ loader: ({ context }) => context.queryClient.ensureQueryData(workspaceOptions), head: () => pageHead('Business profile', 'Manage your TAVO business profile privately.', true), component: () => <WorkspacePage view="onboarding"/> });
