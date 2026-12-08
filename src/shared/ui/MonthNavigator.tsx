import { Pressable, View } from 'react-native';

import { sizes, useScaledSize } from '../theme';
import { Icon, type IconName } from './icons';
import { Text } from './Text';

const ARROW_STROKE_WIDTH = 2.1;
const DISABLED_OPACITY = 0.45;
const PREVIOUS_MONTH_LABEL = 'Mes anterior';
const NEXT_MONTH_LABEL = 'Mes siguiente';

type MonthArrowProps = {
  icon: IconName;
  label: string;
  disabled?: boolean;
  onPress: () => void;
};

function MonthArrow({ icon, label, disabled = false, onPress }: MonthArrowProps) {
  const scaled = useScaledSize();

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      className="min-h-touch min-w-touch items-center justify-center rounded-field bg-surface-2 active:opacity-70"
      style={disabled ? { opacity: DISABLED_OPACITY } : null}
    >
      <Icon name={icon} size={scaled(sizes.iconLg)} color="link" strokeWidth={ARROW_STROKE_WIDTH} />
    </Pressable>
  );
}

export type MonthNavigatorProps = {
  // Mes y año en texto, por ejemplo "noviembre 2026".
  label: string;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

// Título del mes con flechas para ir al anterior y al siguiente.
export function MonthNavigator({ label, canGoNext, onPrevious, onNext }: MonthNavigatorProps) {
  return (
    <View className="flex-row items-center justify-between gap-sm">
      <View className="flex-1" accessibilityLiveRegion="polite">
        <Text
          role="sectionTitle"
          accessibilityRole="header"
          style={{ textTransform: 'capitalize' }}
        >
          {label}
        </Text>
      </View>
      <View className="flex-row gap-sm">
        <MonthArrow icon="back" label={PREVIOUS_MONTH_LABEL} onPress={onPrevious} />
        <MonthArrow
          icon="chevronRight"
          label={NEXT_MONTH_LABEL}
          disabled={!canGoNext}
          onPress={onNext}
        />
      </View>
    </View>
  );
}
