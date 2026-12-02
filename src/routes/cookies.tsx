import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/cookies')({ head: () => pageHead('Cookies and browser storage', 'Understand essential account storage and TAVO tracking practices.'), component: () => <InformationPage page="cookies"/> });
