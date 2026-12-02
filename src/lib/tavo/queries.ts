import { queryOptions } from '@tanstack/react-query';
import { readPublic, readWorkspace } from './data.functions';
export const publicOptions = queryOptions({ queryKey: ['tavo-public'], queryFn: () => readPublic(), staleTime: 60000 });
export const workspaceOptions = queryOptions({ queryKey: ['tavo-workspace'], queryFn: () => readWorkspace(), staleTime: 30000 });
