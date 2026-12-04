import { useRouter } from 'expo-router';

import { isApiError } from '@/core/api';
import {
  MembershipCard,
  NO_MEMBERSHIPS_MESSAGE,
  useCurrentMembership,
} from '@/features/membership';
import { Button, EmptyState, ErrorState, LoadingIndicator } from '@/shared/ui';

import { MEMBERSHIP_LOAD_ERROR_MESSAGE, VIEW_HISTORY_LABEL } from '../messages';

// La membresía actual con sus estados de carga, error y vacío, independiente de la asistencia.
export function MembershipSection() {
  const router = useRouter();
  const { data, error, isPending, refetch } = useCurrentMembership();

  if (isPending) {
    return <LoadingIndicator layout="inline" />;
  }

  // Ya no está cargando y no hay dato (ni siquiera null): la consulta falló.
  if (data === undefined) {
    const message = isApiError(error) ? error.message : MEMBERSHIP_LOAD_ERROR_MESSAGE;
    return <ErrorState message={message} onRetry={refetch} layout="inline" />;
  }

  if (data === null) {
    return <EmptyState message={NO_MEMBERSHIPS_MESSAGE} layout="inline" />;
  }

  return (
    <>
      <MembershipCard membership={data} />
      {/* Provisional hasta la navegación definitiva (T6 a T8). */}
      <Button
        label={VIEW_HISTORY_LABEL}
        onPress={() => router.navigate('/membership-history')}
        variant="secondary"
      />
    </>
  );
}
