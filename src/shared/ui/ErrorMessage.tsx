import Animated from 'react-native-reanimated';

import { sizes, useMotion, useScaledSize } from '../theme';
import { Icon } from './icons';
import { Text } from './Text';
import { ICON_STROKE_WIDTH } from './ui-constants';

export type ErrorMessageProps = {
  message: string;
};

// Texto de error con ícono que además se anuncia de inmediato a los lectores de pantalla.
export function ErrorMessage({ message }: ErrorMessageProps) {
  const motion = useMotion();
  const scaled = useScaledSize();

  return (
    <Animated.View
      entering={motion.enter()}
      accessibilityRole="alert"
      accessibilityLiveRegion="assertive"
      className="flex-row items-start gap-xs"
    >
      <Icon
        name="error"
        size={scaled(sizes.iconSm)}
        color="danger"
        strokeWidth={ICON_STROKE_WIDTH}
      />
      <Text role="error" color="danger" style={{ flex: 1 }}>
        {message}
      </Text>
    </Animated.View>
  );
}
