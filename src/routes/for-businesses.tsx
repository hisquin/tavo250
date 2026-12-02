import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/for-businesses')({ head: () => pageHead('For small and growing businesses', 'Discover how TAVO helps businesses evaluate and organise relevant opportunities.'), component: () => <InformationPage page="for-businesses"/> });
