import { isApiError } from '@/core/api';
import { MembershipCard, useCurrentMembership } from '@/features/membership';
import { EmptyState, ErrorState, LoadingIndicator, Screen, ScrollScreen } from '@/shared/ui';

import { AccountActions } from '../components/AccountActions';
import { MEMBERSHIP_LOAD_ERROR_MESSAGE, NO_MEMBERSHIP_MESSAGE } from '../messages';

export function HomeScreen() {
  const { data, error, isPending, refetch } = useCurrentMembership();

  if (isPending) {
    return (
      <Screen>
        <LoadingIndicator />
        <AccountActions />
      </Screen>
    );
  }

  // Ya no está cargando y no hay dato (ni siquiera null): la consulta falló.
  if (data === undefined) {
    const message = isApiError(error) ? error.message : MEMBERSHIP_LOAD_ERROR_MESSAGE;
    return (
      <Screen>
        <ErrorState message={message} onRetry={refetch} />
        <AccountActions />
      </Screen>
    );
  }

  if (data === null) {
    return (
      <Screen>
        <EmptyState message={NO_MEMBERSHIP_MESSAGE} />
        <AccountActions />
      </Screen>
    );
  }

  return (
    <ScrollScreen>
      <MembershipCard membership={data} />
      <AccountActions />
    </ScrollScreen>
  );
}
