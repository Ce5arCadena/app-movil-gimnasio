import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';

import { sizes, useMotion, useScaledSize } from '@/shared/theme';
import {
  Button,
  Icon,
  IconTile,
  Screen,
  Text,
  type IconName,
  type IconTileTone,
} from '@/shared/ui';

const RESULT_ICON_SIZE = 96;
const NOTE_ICON_STROKE_WIDTH = 1.9;

export type ResultAction = {
  label: string;
  onPress: () => void;
  // Mientras es cierto, la acción muestra carga y la otra queda deshabilitada.
  isLoading?: boolean;
};

export type ResultScreenProps = {
  icon: IconName;
  tone: IconTileTone;
  title: string;
  message: string;
  note?: string;
  primary: ResultAction;
  secondary?: ResultAction;
};

// Pantalla de resultado: ícono, qué pasó y a dónde seguir. La anuncian los lectores de pantalla.
export function ResultScreen({
  icon,
  tone,
  title,
  message,
  note,
  primary,
  secondary,
}: ResultScreenProps) {
  const motion = useMotion();
  const scaled = useScaledSize();

  return (
    <Screen>
      {/* Con letra grande o pantalla pequeña el contenido se desplaza y el pie queda a la vista. */}
      <ScrollView
        className="flex-1"
        contentContainerClassName="pt-xl"
        showsVerticalScrollIndicator={false}
      >
        <View accessibilityLiveRegion="polite" className="gap-md">
          <Animated.View entering={motion.pop()} className="self-start">
            <IconTile name={icon} tone={tone} size={RESULT_ICON_SIZE} />
          </Animated.View>
          <Text role="screenTitle" accessibilityRole="header">
            {title}
          </Text>
          <Text color="ink-soft">{message}</Text>
          {note ? (
            <View className="flex-row gap-sm rounded-lg bg-surface p-md">
              <Icon
                name="info"
                size={scaled(sizes.iconMd)}
                color="focus"
                strokeWidth={NOTE_ICON_STROKE_WIDTH}
              />
              <Text role="bodySm" style={{ flex: 1 }}>
                {note}
              </Text>
            </View>
          ) : null}
        </View>
      </ScrollView>
      <View className="gap-sm">
        <Button label={primary.label} onPress={primary.onPress} isLoading={primary.isLoading} />
        {secondary ? (
          <Button
            label={secondary.label}
            onPress={secondary.onPress}
            variant="ghost"
            disabled={primary.isLoading}
          />
        ) : null}
      </View>
    </Screen>
  );
}
