import { PanResponder, useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { duration, easing, useMotion } from '../theme';

// Desplazamiento vertical mínimo para que el toque pase a ser un arrastre y no un toque simple.
const DRAG_SLOP = 8;
// La hoja se cierra al soltarla pasado este recorrido (pt) o con esta velocidad (pt por ms).
const DISMISS_DISTANCE = 96;
const DISMISS_VELOCITY = 0.8;

const [EXIT_X1, EXIT_Y1, EXIT_X2, EXIT_Y2] = easing.exit;

type SheetDragOptions = {
  // Falso mientras la hoja no se puede cerrar (por ejemplo, con una acción en curso).
  isEnabled: boolean;
  onDismiss: () => void;
};

// Hace que la hoja siga el dedo hacia abajo y la cierra o la devuelve a su sitio al soltar.
// El toque simple lo siguen atendiendo los hijos: el arrastre solo toma el control al moverse hacia abajo.
export function useSheetDrag(options: SheetDragOptions) {
  const motion = useMotion();
  const windowHeight = useWindowDimensions().height;
  const translateY = useSharedValue(0);
  const sheetHeight = useSharedValue(1);

  function dismiss() {
    options.onDismiss();
  }

  function snapBack() {
    translateY.value = motion.timing(0);
  }

  // Con "reducir movimiento" la hoja se cierra sin deslizarse.
  function slideOut() {
    if (motion.reduce) {
      dismiss();
      return;
    }
    translateY.value = withTiming(
      windowHeight,
      { duration: duration.base, easing: Easing.bezier(EXIT_X1, EXIT_Y1, EXIT_X2, EXIT_Y2) },
      (isFinished) => {
        if (isFinished) {
          scheduleOnRN(dismiss);
        }
      },
    );
  }

  // Se recrea en cada render para leer siempre lo último; mientras se arrastra no hay renders.
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponderCapture: (_event, gesture) =>
      options.isEnabled && gesture.dy > DRAG_SLOP && gesture.dy > Math.abs(gesture.dx),
    onPanResponderTerminationRequest: () => false,
    onPanResponderMove: (_event, gesture) => {
      translateY.value = Math.max(0, gesture.dy);
    },
    onPanResponderRelease: (_event, gesture) => {
      if (gesture.dy > DISMISS_DISTANCE || gesture.vy > DISMISS_VELOCITY) {
        slideOut();
        return;
      }
      snapBack();
    },
    onPanResponderTerminate: snapBack,
  });

  const sheetStyle = useAnimatedStyle(() => ({ transform: [{ translateY: translateY.value }] }));

  // El velo se aclara a medida que la hoja baja.
  const scrimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(translateY.value, [0, sheetHeight.value], [1, 0], 'clamp'),
  }));

  function onSheetLayout(event: LayoutChangeEvent) {
    sheetHeight.set(event.nativeEvent.layout.height);
  }

  return { panHandlers: panResponder.panHandlers, sheetStyle, scrimStyle, onSheetLayout };
}
