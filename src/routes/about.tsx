import { createFileRoute } from '@tanstack/react-router';
import { InformationPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
export const Route = createFileRoute('/about')({ head: () => pageHead('Clarity that creates momentum', 'Learn about TAVO, the Rwanda-first opportunity intelligence service for small and growing businesses.'), component: () => <InformationPage page="about"/> });
