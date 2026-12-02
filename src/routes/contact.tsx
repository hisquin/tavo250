import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/tavo/information';
import { pageHead } from '@/lib/tavo/rules';
import { publicOptions } from '@/lib/tavo/queries';
export const Route = createFileRoute('/contact')({ loader: ({context}) => context.queryClient.ensureQueryData(publicOptions), head: () => pageHead('Contact and corrections', 'Contact TAVO and report issues with published opportunity information.'), component: ContactPage });
