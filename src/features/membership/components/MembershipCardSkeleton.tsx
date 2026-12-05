import { View } from 'react-native';

import { useScaledSize } from '@/shared/theme';
import { Skeleton } from '@/shared/ui';

import { LOADING_MEMBERSHIP_LABEL } from '../messages';

const HEADER_HEIGHT = 176;
const FIRST_LINE_WIDTH = '50%';
const SECOND_LINE_WIDTH = '72%';

// Mismo contorno que el pase mientras llegan los datos.
export function MembershipCardSkeleton() {
  const scaled = useScaledSize();

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={LOADING_MEMBERSHIP_LABEL}
      className="overflow-hidden rounded-card bg-surface"
    >
      <Skeleton height={scaled(HEADER_HEIGHT)} radius={0} />
      <View className="gap-sm p-lg">
        <Skeleton width={FIRST_LINE_WIDTH} />
        <Skeleton width={SECOND_LINE_WIDTH} />
      </View>
    </View>
  );
}
