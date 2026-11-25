import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export type ScreenProps = {
  children: ReactNode;
};

// Pantalla fija: fondo, área segura y margen de token. Para contenido largo usar ScrollScreen.
export function Screen({ children }: ScreenProps) {
  return (
    <View className="flex-1 bg-bg">
      <SafeAreaView style={{ flex: 1 }}>
        <View className="flex-1 gap-md p-md">{children}</View>
      </SafeAreaView>
    </View>
  );
}
