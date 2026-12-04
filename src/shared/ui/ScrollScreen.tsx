import { KeyboardAvoidingView, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { space } from '../theme';
import { keyboardBehavior } from './keyboard';
import { SCREEN_PADDING_X, type ScreenProps } from './Screen';
import { useBottomReserve } from './use-bottom-reserve';

// Único scroll de la pantalla. KeyboardAvoidingView va por fuera del área segura para medir desde el
// borde de la ventana; más adentro no contaría el área segura ni el margen. Lleva el fondo del tema
// porque el relleno que reserva para el teclado se pinta con su propio fondo.
export function ScrollScreen({ children, bottom = 'none' }: ScreenProps) {
  const paddingBottom = useBottomReserve(bottom);

  return (
    <KeyboardAvoidingView behavior={keyboardBehavior} className="flex-1 bg-bg">
      <View className="flex-1">
        <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerClassName="gap-md"
            contentContainerStyle={{
              paddingHorizontal: SCREEN_PADDING_X,
              paddingTop: space.md,
              paddingBottom,
            }}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
      </View>
    </KeyboardAvoidingView>
  );
}
