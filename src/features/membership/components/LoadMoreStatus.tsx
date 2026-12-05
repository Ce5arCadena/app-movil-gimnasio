import { View } from 'react-native';

import { sizes, useScaledSize } from '@/shared/theme';
import { Banner, Icon, RETRY_LABEL, Text } from '@/shared/ui';

import {
  LOAD_MORE_ERROR_MESSAGE,
  LOADING_MORE_MESSAGE,
  NO_MORE_MEMBERSHIPS_MESSAGE,
} from '../messages';

export type LoadMoreState = 'idle' | 'loading' | 'error' | 'end';

export type LoadMoreStatusProps = {
  state: LoadMoreState;
  onRetry: () => void;
};

// Pie de la lista: lo ya cargado se queda arriba; aquí solo se ve el avance, el fallo o el final.
export function LoadMoreStatus({ state, onRetry }: LoadMoreStatusProps) {
  const scaled = useScaledSize();

  switch (state) {
    case 'loading':
      return (
        <View
          accessibilityRole="progressbar"
          accessibilityLabel={LOADING_MORE_MESSAGE}
          className="flex-row items-center justify-center gap-sm py-md"
        >
          <Icon name="clock" size={scaled(sizes.iconMd)} color="focus" />
          <Text role="bodySm" color="ink-soft">
            {LOADING_MORE_MESSAGE}
          </Text>
        </View>
      );
    case 'error':
      return (
        <View className="py-md">
          <Banner
            tone="danger"
            message={LOAD_MORE_ERROR_MESSAGE}
            actionLabel={RETRY_LABEL}
            onAction={onRetry}
          />
        </View>
      );
    case 'end':
      return (
        <View className="flex-row items-center gap-md py-md">
          <View className="h-px flex-1 bg-border" />
          <Text role="label" color="ink-faint">
            {NO_MORE_MEMBERSHIPS_MESSAGE}
          </Text>
          <View className="h-px flex-1 bg-border" />
        </View>
      );
    case 'idle':
      return null;
  }
}
