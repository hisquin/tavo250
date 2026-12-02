import { createFileRoute } from '@tanstack/react-router';
import { AuthPage } from '@/components/tavo/auth-page';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/sign-in')({ head: () => pageHead('Sign in', 'Access your TAVO business opportunity workspace.', true), component: () => <AuthPage mode="sign-in"/> });
