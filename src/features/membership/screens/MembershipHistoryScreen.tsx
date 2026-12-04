import { FlatList } from 'react-native';
import { useRouter } from 'expo-router';

import { isApiError } from '@/core/api';
import { Button, EmptyState, ErrorState, LoadingIndicator, Screen, Text } from '@/shared/ui';

import { LoadMoreStatus } from '../components/LoadMoreStatus';
import { MembershipCard } from '../components/MembershipCard';
import { useMembershipHistory } from '../hooks/useMembershipHistory';
import {
  BACK_LABEL,
  HISTORY_LOAD_ERROR_MESSAGE,
  HISTORY_TITLE,
  NO_MEMBERSHIPS_MESSAGE,
} from '../messages';

function HistoryContent() {
  const {
    data,
    error,
    isPending,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useMembershipHistory();

  if (isPending) {
    return <LoadingIndicator />;
  }

  // Ya no está cargando y no hay dato: falló la primera página.
  if (data === undefined) {
    const message = isApiError(error) ? error.message : HISTORY_LOAD_ERROR_MESSAGE;
    return <ErrorState message={message} onRetry={refetch} />;
  }

  if (data.length === 0) {
    return <EmptyState message={NO_MEMBERSHIPS_MESSAGE} />;
  }

  // isFetchingNextPage tarda un fotograma en reflejarse: cancelRefetch false evita que un segundo aviso
  // seguido cancele y repita la página en curso. Tras un fallo no se pide sola (el scroll la dispararía
  // sin parar): lo decide "Reintentar".
  function loadMore() {
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage({ cancelRefetch: false });
    }
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(membership) => String(membership.id)}
      renderItem={({ item }) => <MembershipCard membership={item} />}
      contentContainerClassName="gap-md"
      onEndReached={loadMore}
      ListFooterComponent={
        <LoadMoreStatus
          isLoading={isFetchingNextPage}
          hasFailed={isFetchNextPageError}
          onRetry={() => fetchNextPage()}
        />
      }
    />
  );
}

export function MembershipHistoryScreen() {
  const router = useRouter();

  return (
    <Screen>
      <Text role="screenTitle">{HISTORY_TITLE}</Text>
      {/* dismissTo vuelve al inicio sin apilarlo otra vez y también sirve si se abrió esta pantalla directo. */}
      <Button label={BACK_LABEL} onPress={() => router.dismissTo('/')} variant="secondary" />
      <HistoryContent />
    </Screen>
  );
}
