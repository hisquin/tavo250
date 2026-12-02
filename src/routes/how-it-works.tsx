import { createFileRoute } from '@tanstack/react-router';
import { HowItWorks } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
import { publicOptions } from '@/lib/tavo/queries';
export const Route = createFileRoute('/how-it-works')({ head: () => pageHead('How TAVO works', 'Discover, understand and pursue relevant business opportunities with TAVO.'), component: HowItWorks });
