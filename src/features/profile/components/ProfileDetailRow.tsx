import { View } from 'react-native';

import { MAX_FONT_SIZE_MULTIPLIER_LARGE, sizes, useScaledSize } from '@/shared/theme';
import { IconTile, Text } from '@/shared/ui';

import { UNREGISTERED_VALUE } from '../messages';
import type { ProfileDetail } from '../profile-details';

export function ProfileDetailRow({ icon, label, value, ellipsizeMode }: ProfileDetail) {
  const scaled = useScaledSize();

  return (
    <View
      accessible
      className="flex-row items-center py-sm"
      style={{ minHeight: scaled(sizes.detailRowMinHeight), gap: scaled(sizes.rowGap) }}
    >
      <IconTile name={icon} tone="info" size={sizes.rowTile} iconSize={sizes.rowTileIcon} />
      <View className="min-w-0 flex-1 flex-row items-center gap-x-sm">
        {/* Tope de texto menor: con el general, "Fecha de ingreso" no dejaría sitio al valor. */}
        <Text
          role="bodySm"
          color="ink-soft"
          className="shrink-0"
          numberOfLines={1}
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER_LARGE}
        >
          {label}
        </Text>
        <Text
          role="rowText"
          color={value ? 'ink' : 'ink-faint'}
          tabular
          className="min-w-0 flex-1"
          style={{ textAlign: 'right' }}
          numberOfLines={1}
          ellipsizeMode={ellipsizeMode}
          maxFontSizeMultiplier={MAX_FONT_SIZE_MULTIPLIER_LARGE}
        >
          {value || UNREGISTERED_VALUE}
        </Text>
      </View>
    </View>
  );
}
