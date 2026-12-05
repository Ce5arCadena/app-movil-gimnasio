import { View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated from 'react-native-reanimated';

import { isApiError } from '@/core/api';
import {
  MembershipCard,
  MembershipCardSkeleton,
  NO_MEMBERSHIPS_MESSAGE,
  useCurrentMembership,
} from '@/features/membership';
import { useMotion } from '@/shared/theme';
import { Button, EmptyState, ErrorState, Text } from '@/shared/ui';

import { MEMBERSHIP_LOAD_ERROR_MESSAGE, MEMBERSHIP_TITLE, VIEW_HISTORY_LABEL } from '../messages';

// Posición de la sección en la entrada escalonada del inicio (la asistencia de hoy va primero).
const ENTER_INDEX = 1;

// Contenido de la sección: el pase, o su carga, error o vacío. Independiente de la asistencia.
function MembershipContent() {
  const { data, error, isPending, refetch } = useCurrentMembership();

  if (isPending) {
    return <MembershipCardSkeleton />;
  }

  // Ya no está cargando y no hay dato (ni siquiera null): la consulta falló.
  if (data === undefined) {
    const message = isApiError(error) ? error.message : MEMBERSHIP_LOAD_ERROR_MESSAGE;
    return <ErrorState message={message} onRetry={() => refetch()} layout="inline" />;
  }

  if (data === null) {
    return <EmptyState message={NO_MEMBERSHIPS_MESSAGE} icon="pass" layout="inline" />;
  }

  return <MembershipCard membership={data} />;
}

export function MembershipSection() {
  const router = useRouter();
  const motion = useMotion();

  return (
    <Animated.View entering={motion.enter(ENTER_INDEX)} className="gap-sm">
      <View className="flex-row flex-wrap items-center justify-between gap-sm">
        <Text role="sectionTitle" accessibilityRole="header">
          {MEMBERSHIP_TITLE}
        </Text>
        {/* navigate, a diferencia de push, no apila otra copia con dos toques seguidos. */}
        <Button
          label={VIEW_HISTORY_LABEL}
          onPress={() => router.navigate('/membership-history')}
          variant="ghost"
          size="sm"
          fullWidth={false}
        />
      </View>
      <MembershipContent />
    </Animated.View>
  );
}
