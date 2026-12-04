import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { duration, radius, space, spring, useMotion, useThemeRole } from '../theme';
import { Button } from './Button';
import type { IconName } from './icons';
import { IconTile } from './IconTile';
import { keyboardBehavior } from './keyboard';
import { Text } from './Text';

const CANCEL_LABEL = 'Cancelar';
const LOADING_LABEL = 'Un momento…';
const CLOSE_LABEL = 'Cerrar';
const TILE_SIZE = 48;

export type ConfirmSheetProps = {
  visible: boolean;
  icon: IconName;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  isLoading?: boolean;
  // Contenido opcional entre el mensaje y los botones, por ejemplo un campo.
  children?: ReactNode;
};

// Hoja inferior para confirmar una acción destructiva: botón destructivo arriba y "Cancelar" debajo.
export function ConfirmSheet({
  visible,
  icon,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
  isLoading = false,
  children,
}: ConfirmSheetProps) {
  const insets = useSafeAreaInsets();
  const motion = useMotion();
  const scrimColor = useThemeRole('modalScrim');

  // Mientras la acción está en curso no se puede cerrar la hoja.
  function requestClose() {
    if (!isLoading) {
      onCancel();
    }
  }

  const sheetEntering = motion.reduce
    ? FadeIn.duration(duration.fast)
    : SlideInDown.springify().damping(spring.tab.damping).stiffness(spring.tab.stiffness);
  const sheetExiting = motion.reduce
    ? FadeOut.duration(duration.fast)
    : SlideOutDown.duration(duration.base);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={requestClose}
    >
      <Animated.View
        entering={FadeIn.duration(duration.base)}
        exiting={FadeOut.duration(duration.fast)}
        className="absolute inset-0"
        style={{ backgroundColor: scrimColor }}
      >
        <Pressable
          onPress={requestClose}
          accessibilityRole="button"
          accessibilityLabel={CLOSE_LABEL}
          className="flex-1"
        />
      </Animated.View>
      <KeyboardAvoidingView
        behavior={keyboardBehavior}
        pointerEvents="box-none"
        className="flex-1 justify-end"
      >
        <Animated.View
          entering={sheetEntering}
          exiting={sheetExiting}
          accessibilityViewIsModal
          className="mx-sm gap-md bg-surface px-lg pb-lg pt-sm"
          style={{
            borderRadius: radius.sheetBottom,
            marginBottom: Math.max(space.sm, insets.bottom),
          }}
        >
          <View className="h-1 w-10 self-center rounded-full bg-border" />
          <View className="flex-row items-start gap-md">
            <IconTile name={icon} tone="danger" size={TILE_SIZE} />
            <View className="flex-1 gap-xs">
              <Text role="cardTitle">{title}</Text>
              <Text role="bodySm" color="ink-soft">
                {message}
              </Text>
            </View>
          </View>
          {children}
          <View className="gap-sm">
            <Button
              label={confirmLabel}
              variant="danger-solid"
              isLoading={isLoading}
              loadingLabel={LOADING_LABEL}
              onPress={onConfirm}
            />
            <Button
              label={CANCEL_LABEL}
              variant="secondary"
              disabled={isLoading}
              onPress={onCancel}
            />
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
