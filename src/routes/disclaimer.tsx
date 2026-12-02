import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/disclaimer')({ head: () => pageHead('Service disclaimer', 'TAVO is an independent information service, not an awarding organisation.'), component: () => <InformationPage page="disclaimer"/> });
