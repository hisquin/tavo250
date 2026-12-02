import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/terms')({ head: () => pageHead('Terms of use', 'Review TAVO service boundaries and draft terms of use.'), component: () => <InformationPage page="terms"/> });
