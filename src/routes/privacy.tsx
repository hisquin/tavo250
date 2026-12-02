import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/privacy')({ head: () => pageHead('Privacy notice', 'Review the draft TAVO privacy notice and account information practices.'), component: () => <InformationPage page="privacy"/> });
