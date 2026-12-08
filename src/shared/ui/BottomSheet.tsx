import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, View } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { duration, radius, space, useMotion, useThemeRole } from '../theme';
import { keyboardBehavior } from './keyboard';
import { useSheetDrag } from './use-sheet-drag';

const CLOSE_LABEL = 'Cerrar';

type SheetFrameProps = {
  onClose: () => void;
  isDismissable: boolean;
  children: ReactNode;
};

// Vive solo mientras la hoja está abierta, así cada apertura empieza en su sitio.
function SheetFrame({ onClose, isDismissable, children }: SheetFrameProps) {
  const insets = useSafeAreaInsets();
  const motion = useMotion();
  const scrimColor = useThemeRole('modalScrim');
  const drag = useSheetDrag({ isEnabled: isDismissable, onDismiss: onClose });

  return (
    <>
      <Animated.View
        entering={FadeIn.duration(duration.base)}
        exiting={FadeOut.duration(duration.fast)}
        className="absolute inset-0"
      >
        <Animated.View
          className="flex-1"
          style={[{ backgroundColor: scrimColor }, drag.scrimStyle]}
        >
          <Pressable
            onPress={onClose}
            accessibilityRole="button"
            accessibilityLabel={CLOSE_LABEL}
            className="flex-1"
          />
        </Animated.View>
      </Animated.View>
      <KeyboardAvoidingView
        behavior={keyboardBehavior}
        pointerEvents="box-none"
        className="flex-1 justify-end"
      >
        {/* La entrada y el arrastre van en vistas distintas: ambos mueven la hoja. */}
        <Animated.View
          entering={motion.sheetEnter}
          exiting={motion.sheetExit}
          accessibilityViewIsModal
          className="mx-sm"
          style={{ marginBottom: Math.max(space.sm, insets.bottom) }}
        >
          <Animated.View
            {...drag.panHandlers}
            onLayout={drag.onSheetLayout}
            className="gap-md bg-surface px-lg pb-lg"
            style={[{ borderRadius: radius.sheetBottom }, drag.sheetStyle]}
          >
            {/* Franja de agarre: el asa con área táctil cómoda, a todo el ancho de la hoja. */}
            <View className="-mb-sm min-h-touch items-center justify-center">
              <View className="h-1 w-10 rounded-full bg-border" />
            </View>
            {children}
          </Animated.View>
        </Animated.View>
      </KeyboardAvoidingView>
    </>
  );
}

export type BottomSheetProps = {
  visible: boolean;
  // Se pide al tocar el velo, al arrastrar la hoja hacia abajo o con el gesto de retroceso del sistema.
  onClose: () => void;
  // Falso mientras la hoja no se puede cerrar con el arrastre; quien pasa onClose decide el resto.
  isDismissable?: boolean;
  children: ReactNode;
};

// Hoja pegada abajo sobre un velo. Solo pone el marco (velo, asa, animación y arrastre para cerrar); el contenido es libre.
export function BottomSheet({
  visible,
  onClose,
  isDismissable = true,
  children,
}: BottomSheetProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <SheetFrame onClose={onClose} isDismissable={isDismissable}>
        {children}
      </SheetFrame>
    </Modal>
  );
}
