import { useQuery } from '@tanstack/react-query';

import { getCurrentMembership } from '../api';

export function useCurrentMembership() {
  return useQuery({
    queryKey: ['membership', 'current'],
    queryFn: getCurrentMembership,
  });
}
