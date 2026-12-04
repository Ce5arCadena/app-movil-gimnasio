import type { ReactNode } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { space } from '../theme';
import { useBottomReserve, type ScreenBottom } from './use-bottom-reserve';

export const SCREEN_PADDING_X = 20;

export type ScreenProps = {
  children: ReactNode;
  bottom?: ScreenBottom;
};

// Pantalla fija: fondo, área segura y margen. Para contenido largo usar ScrollScreen.
// El área segura inferior no se aplica aquí: la suma la reserva de abajo.
export function Screen({ children, bottom = 'none' }: ScreenProps) {
  const paddingBottom = useBottomReserve(bottom);

  return (
    <View className="flex-1 bg-bg">
      <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
        <View
          className="flex-1 gap-md"
          style={{
            paddingHorizontal: SCREEN_PADDING_X,
            paddingTop: space.md,
            paddingBottom,
          }}
        >
          {children}
        </View>
      </SafeAreaView>
    </View>
  );
}
