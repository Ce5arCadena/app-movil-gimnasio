import { View } from 'react-native';

import { radius, sizes, useScaledSize } from '@/shared/theme';
import { Skeleton } from '@/shared/ui';

import { LOADING_PROFILE_LABEL } from '../messages';

const NAME_WIDTH = 180;
const NAME_HEIGHT = 22;
const EMAIL_WIDTH = 140;
const DETAILS_HEIGHT = 300;

// Mismo hueco que el encabezado y la tarjeta de datos mientras llegan.
export function ProfileSkeleton() {
  const scaled = useScaledSize();
  const avatarSize = scaled(sizes.avatarLg);

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={LOADING_PROFILE_LABEL}
      className="gap-md"
    >
      <View className="items-center gap-sm pt-sm">
        <Skeleton width={avatarSize} height={avatarSize} radius={radius.full} />
        <Skeleton width={scaled(NAME_WIDTH)} height={scaled(NAME_HEIGHT)} />
        <Skeleton width={scaled(EMAIL_WIDTH)} />
      </View>
      <Skeleton height={scaled(DETAILS_HEIGHT)} radius={radius.card} />
    </View>
  );
}
