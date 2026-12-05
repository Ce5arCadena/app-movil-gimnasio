import { useCallback } from 'react';
import {
  Easing,
  FadeIn,
  FadeInDown,
  FadeOut,
  SlideInRight,
  ZoomIn,
  useReducedMotion,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { duration, easing, MAX_STAGGER_ITEMS, spring, type DurationName } from './motion';

const ENTER_OFFSET_Y = 16;
const PRESSED_SCALE = 0.97;
// Con "reducir movimiento" la escala casi no se nota, pero sigue dando respuesta al toque.
const PRESSED_SCALE_REDUCED = 0.98;

function bezier(name: keyof typeof easing) {
  const [x1, y1, x2, y2] = easing[name];
  return Easing.bezier(x1, y1, x2, y2);
}

// Presets de animación. Con "reducir movimiento" todos caen a un fundido corto, sin desplazamiento ni escala.
export function useMotion() {
  const reduce = useReducedMotion();
  const reducedFade = FadeIn.duration(duration.fast);

  function enter(index = 0) {
    if (reduce) {
      return reducedFade;
    }
    const delay = Math.min(index, MAX_STAGGER_ITEMS - 1) * duration.stagger;
    return FadeInDown.duration(duration.slow)
      .delay(delay)
      .easing(bezier('standard'))
      .withInitialValues({ transform: [{ translateY: ENTER_OFFSET_Y }] });
  }

  function pop(delay = 0) {
    if (reduce) {
      return reducedFade;
    }
    return ZoomIn.springify()
      .damping(spring.pop.damping)
      .stiffness(spring.pop.stiffness)
      .delay(delay);
  }

  // Estable entre renders: se usa como dependencia de efectos.
  const slide = useCallback(
    (to: number) => {
      if (reduce) {
        return withTiming(to, { duration: 0 });
      }
      return withSpring(to, spring.tab);
    },
    [reduce],
  );

  function press(isDown: boolean) {
    if (reduce) {
      return withTiming(isDown ? PRESSED_SCALE_REDUCED : 1, { duration: duration.instant });
    }
    return withSpring(isDown ? PRESSED_SCALE : 1, spring.press);
  }

  function timing(to: number, name: DurationName = 'base') {
    const ms = reduce ? duration.fast : duration[name];
    return withTiming(to, { duration: ms, easing: bezier('standard') });
  }

  return {
    reduce,
    enter,
    push: reduce ? reducedFade : SlideInRight.duration(duration.slow).easing(bezier('standard')),
    exit: FadeOut.duration(duration.fast),
    pop,
    slide,
    press,
    timing,
  };
}
