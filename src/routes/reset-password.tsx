import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/tavo/auth-page';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/reset-password')({ head: () => pageHead('Set a new password', 'Access your TAVO business opportunity workspace.', true), component: () => <AuthPage mode="reset"/> });
