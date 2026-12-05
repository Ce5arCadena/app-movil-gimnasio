import { FlatList, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated from 'react-native-reanimated';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { isApiError } from '@/core/api';
import { MAX_STAGGER_ITEMS, space, useMotion } from '@/shared/theme';
import { EmptyState, ErrorState, SCREEN_PADDING_X, ScreenHeader } from '@/shared/ui';

import { LoadMoreStatus, type LoadMoreState } from '../components/LoadMoreStatus';
import { MembershipCard } from '../components/MembershipCard';
import { MembershipCardSkeleton } from '../components/MembershipCardSkeleton';
import { useMembershipHistory } from '../hooks/useMembershipHistory';
import {
  HISTORY_LOAD_ERROR_MESSAGE,
  HISTORY_TITLE,
  HOME_LABEL,
  NO_MEMBERSHIPS_MESSAGE,
} from '../messages';

// El margen lateral va dentro de cada contenido y no fuera de la lista: así la lista ocupa todo el ancho
// y no recorta la sombra de las tarjetas.
const SIDE_PADDING = { paddingHorizontal: SCREEN_PADDING_X };

function HistoryContent() {
  const motion = useMotion();
  const { bottom: bottomInset } = useSafeAreaInsets();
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
    return (
      <View className="gap-md" style={SIDE_PADDING}>
        <MembershipCardSkeleton />
        <MembershipCardSkeleton />
      </View>
    );
  }

  // Ya no está cargando y no hay dato: falló la primera página.
  if (data === undefined) {
    const message = isApiError(error) ? error.message : HISTORY_LOAD_ERROR_MESSAGE;
    return (
      <View className="flex-1" style={SIDE_PADDING}>
        <ErrorState message={message} onRetry={() => refetch()} />
      </View>
    );
  }

  if (data.length === 0) {
    return (
      <View className="flex-1" style={SIDE_PADDING}>
        <EmptyState icon="pass" message={NO_MEMBERSHIPS_MESSAGE} />
      </View>
    );
  }

  // isFetchingNextPage tarda un fotograma en reflejarse: cancelRefetch false evita que un segundo aviso
  // seguido cancele y repita la página en curso. Tras un fallo no se pide sola (el scroll la dispararía
  // sin parar): lo decide "Reintentar".
  function loadMore() {
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage({ cancelRefetch: false });
    }
  }

  function footerState(): LoadMoreState {
    if (isFetchingNextPage) {
      return 'loading';
    }
    if (isFetchNextPageError) {
      return 'error';
    }
    return hasNextPage ? 'idle' : 'end';
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(membership) => String(membership.id)}
      renderItem={({ item, index }) => (
        <Animated.View entering={index < MAX_STAGGER_ITEMS ? motion.enter(index) : undefined}>
          <MembershipCard membership={item} />
        </Animated.View>
      )}
      contentContainerClassName="gap-md"
      contentContainerStyle={{
        ...SIDE_PADDING,
        paddingTop: space.xs,
        paddingBottom: space.md + bottomInset,
      }}
      onEndReached={loadMore}
      ListFooterComponent={<LoadMoreStatus state={footerState()} onRetry={() => fetchNextPage()} />}
    />
  );
}

// No usa Screen: su margen lateral recortaría la sombra de las tarjetas de la lista.
export function MembershipHistoryScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-bg">
      <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
        <View style={{ ...SIDE_PADDING, paddingTop: space.md, paddingBottom: space.md }}>
          {/* dismissTo vuelve al inicio sin apilarlo otra vez y también sirve si se abrió esta pantalla directo. */}
          <ScreenHeader
            title={HISTORY_TITLE}
            backLabel={HOME_LABEL}
            onBack={() => router.dismissTo('/')}
          />
        </View>
        <HistoryContent />
      </SafeAreaView>
    </View>
  );
}
