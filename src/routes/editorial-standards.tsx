import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/editorial-standards')({ head: () => pageHead('Editorial and source standards', 'Understand TAVO source checks, publication requirements, corrections and limitations.'), component: () => <InformationPage page="editorial-standards"/> });
