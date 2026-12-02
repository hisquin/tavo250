import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/tavo/auth-page';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/sign-up')({ head: () => pageHead('Create your account', 'Access your TAVO business opportunity workspace.', true), component: () => <AuthPage mode="sign-up"/> });
