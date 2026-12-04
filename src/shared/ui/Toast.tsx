import { View } from 'react-native';
import Animated, { FadeIn, SlideInUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { duration, space, spring, useMotion } from '../theme';
import { Banner, type BannerTone } from './Banner';

export type ToastProps = {
  message: string;
  tone?: BannerTone;
};

// Solo presentación: quien lo usa decide cuándo mostrarlo y cuándo quitarlo. El temporizador
// de 2,8 s lo gobierna la pantalla o el hook, no este componente. Para que se anime al entrar,
// debe montarse al mostrarlo y desmontarse al ocultarlo.
export function Toast({ message, tone = 'success' }: ToastProps) {
  const insets = useSafeAreaInsets();
  const motion = useMotion();

  const entering = motion.reduce
    ? FadeIn.duration(duration.fast)
    : SlideInUp.springify().damping(spring.tab.damping).stiffness(spring.tab.stiffness);

  return (
    <View
      pointerEvents="box-none"
      className="absolute left-0 right-0 px-md"
      style={{ top: insets.top + space.xs }}
    >
      <Animated.View entering={entering} exiting={motion.exit}>
        <Banner tone={tone} message={message} />
      </Animated.View>
    </View>
  );
}
