import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { useMotion } from '@/shared/theme';
import { GymPattern, LoadingIndicator } from '@/shared/ui';

import { BrandMark } from '../components/BrandMark';
import { LOADING_SESSION_LABEL } from '../messages';

const PATTERN_ID = 'gym-pattern-session-loading';
const PATTERN_OPACITY = 0.32;

export function SessionLoadingScreen() {
  const motion = useMotion();

  return (
    <View className="flex-1 items-center justify-center gap-lg bg-accent-800">
      <GymPattern id={PATTERN_ID} opacity={PATTERN_OPACITY} />
      <Animated.View entering={motion.pop()}>
        <BrandMark size="large" />
      </Animated.View>
      <LoadingIndicator layout="inline" tone="onAccent" label={LOADING_SESSION_LABEL} />
    </View>
  );
}
