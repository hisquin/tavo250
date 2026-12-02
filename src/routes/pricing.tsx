import { createFileRoute } from '@tanstack/react-router';
import { PricingPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
import { publicOptions } from '@/lib/tavo/queries';
export const Route = createFileRoute('/pricing')({ loader: ({context}) => context.queryClient.ensureQueryData(publicOptions), head: () => pageHead('Pricing and plans', 'TAVO plan structures and pricing publication status.'), component: PricingPage });
