import { useQuery } from '@tanstack/react-query';

import { getProfile } from '../api';

const PROFILE_KEY = ['profile'];

export function useProfile() {
  return useQuery({ queryKey: PROFILE_KEY, queryFn: getProfile });
}
