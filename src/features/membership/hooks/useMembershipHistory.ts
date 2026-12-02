import { useInfiniteQuery } from '@tanstack/react-query';

import { getMembershipPage } from '../api';
import type { Membership, MembershipPage } from '../types';

const FIRST_PAGE = 1;

// La última página es la que lo dice: así no se pide una página más allá del final.
function getNextPage(lastPage: MembershipPage): number | undefined {
  if (lastPage.current_page < lastPage.last_page) {
    return lastPage.current_page + 1;
  }
  return undefined;
}

function joinPages(data: { pages: MembershipPage[] }): Membership[] {
  return data.pages.flatMap((page) => page.data);
}

// `data` es la lista de membresías de todas las páginas cargadas, en el orden en que llegaron.
export function useMembershipHistory() {
  return useInfiniteQuery({
    queryKey: ['membership', 'history'],
    queryFn: ({ pageParam }) => getMembershipPage(pageParam),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: getNextPage,
    select: joinPages,
  });
}
