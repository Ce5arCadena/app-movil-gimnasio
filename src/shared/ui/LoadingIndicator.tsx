import { ActivityIndicator, View } from 'react-native';

import { useThemeColor } from '../theme';

export function LoadingIndicator() {
  const color = useThemeColor('primary');

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityLabel="Cargando"
      className="flex-1 items-center justify-center p-lg"
    >
      <ActivityIndicator size="large" color={color} />
    </View>
  );
}
