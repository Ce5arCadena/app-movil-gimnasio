import { Pressable, View } from 'react-native';

import { sizes, space, useElevations, useScaledSize } from '../theme';
import { Icon } from './icons';
import { Text } from './Text';
import { ICON_STROKE_WIDTH } from './ui-constants';

export type ScreenHeaderProps = {
  title: string;
  subtitle?: string;
  // Destino al que vuelve la pastilla. Sin él (pantalla raíz) no hay pastilla.
  backLabel?: string;
  onBack?: () => void;
};

// Encabezado de pantalla apilada: pastilla "‹ Destino" y título grande.
export function ScreenHeader({ title, subtitle, backLabel, onBack }: ScreenHeaderProps) {
  const elevations = useElevations();
  const scaled = useScaledSize();
  const showBack = backLabel !== undefined && onBack !== undefined;

  return (
    <View className="gap-sm">
      {showBack ? (
        <Pressable
          onPress={onBack}
          accessibilityRole="button"
          accessibilityLabel={`Volver a ${backLabel}`}
          hitSlop={space.sm}
          className="min-h-touch flex-row items-center gap-xs self-start rounded-pill bg-surface pl-sm pr-md active:opacity-70"
          style={elevations.e1}
        >
          <Icon
            name="back"
            size={scaled(sizes.iconXl)}
            color="link"
            strokeWidth={ICON_STROKE_WIDTH}
          />
          <Text role="label" color="link">
            {backLabel}
          </Text>
        </Pressable>
      ) : null}
      <Text role="screenTitle" accessibilityRole="header">
        {title}
      </Text>
      {subtitle ? (
        <Text role="body" color="ink-soft">
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}
