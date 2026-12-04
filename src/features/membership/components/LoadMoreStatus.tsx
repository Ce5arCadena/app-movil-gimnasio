import { ActivityIndicator, View } from 'react-native';

import { useThemeColor } from '@/shared/theme';
import { Button, ErrorMessage, RETRY_LABEL } from '@/shared/ui';

import { LOAD_MORE_ERROR_MESSAGE } from '../messages';

export type LoadMoreStatusProps = {
  isLoading: boolean;
  hasFailed: boolean;
  onRetry: () => void;
};

// Pie de la lista: lo ya cargado se queda arriba; aquí solo se ve el avance o el fallo de la siguiente página.
export function LoadMoreStatus({ isLoading, hasFailed, onRetry }: LoadMoreStatusProps) {
  const spinnerColor = useThemeColor('primary');

  if (isLoading) {
    return (
      <View className="items-center p-md">
        <ActivityIndicator color={spinnerColor} />
      </View>
    );
  }

  if (hasFailed) {
    return (
      <View className="items-center gap-sm p-md">
        <ErrorMessage message={LOAD_MORE_ERROR_MESSAGE} />
        <Button label={RETRY_LABEL} onPress={onRetry} variant="secondary" />
      </View>
    );
  }

  return null;
}
