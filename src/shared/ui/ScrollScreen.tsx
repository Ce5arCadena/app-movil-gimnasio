import type { ReactNode, Ref } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  View,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { space } from '../theme';
import { keyboardBehavior } from './keyboard';
import { SCREEN_PADDING_X, type ScreenProps } from './Screen';
import { useBottomReserve } from './use-bottom-reserve';

const SCROLL_EVENT_INTERVAL_MS = 16;

export type ScrollScreenProps = ScreenProps & {
  // Distancia recorrida desde arriba, para reaccionar al scroll (por ejemplo, compactar un botón).
  onScroll?: (offsetY: number) => void;
  // Barra fija bajo el scroll (por ejemplo, la de guardar). Sube con el teclado y no tapa el contenido.
  footer?: ReactNode;
  // Para mover el scroll desde la pantalla, por ejemplo al inicio cuando aparece un error.
  scrollRef?: Ref<ScrollViewInstance>;
};

// Único scroll de la pantalla. KeyboardAvoidingView va por fuera del área segura para medir desde el
// borde de la ventana; más adentro no contaría el área segura ni el margen. Lleva el fondo del tema
// porque el relleno que reserva para el teclado se pinta con su propio fondo.
export function ScrollScreen({
  children,
  bottom = 'none',
  onScroll,
  footer,
  scrollRef,
}: ScrollScreenProps) {
  const reserve = useBottomReserve(bottom);
  const footerReserve = useBottomReserve('none');
  // Con barra fija, el área segura inferior ya la cubre la barra. Límite conocido: con el teclado
  // abierto la barra conserva ese relleno (unos 34 pt en iPhone con barra de inicio): quitarlo exige
  // escuchar los eventos del teclado y no compensa el hueco.
  const paddingBottom = footer ? space.md : reserve;

  function handleScroll(event: NativeSyntheticEvent<NativeScrollEvent>) {
    onScroll?.(event.nativeEvent.contentOffset.y);
  }

  return (
    <KeyboardAvoidingView behavior={keyboardBehavior} className="flex-1 bg-bg">
      <View className="flex-1">
        <SafeAreaView edges={['top', 'left', 'right']} style={{ flex: 1 }}>
          <ScrollView
            ref={scrollRef}
            keyboardShouldPersistTaps="handled"
            onScroll={onScroll ? handleScroll : undefined}
            scrollEventThrottle={SCROLL_EVENT_INTERVAL_MS}
            contentContainerClassName="gap-md"
            contentContainerStyle={{
              // El contenido ocupa al menos la pantalla: así un botón puede empujarse al fondo.
              flexGrow: 1,
              paddingHorizontal: SCREEN_PADDING_X,
              paddingTop: space.md,
              paddingBottom,
            }}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
        {footer ? (
          <View
            className="gap-sm border-t border-border bg-surface pt-sm"
            style={{ paddingHorizontal: SCREEN_PADDING_X, paddingBottom: footerReserve }}
          >
            {footer}
          </View>
        ) : null}
      </View>
    </KeyboardAvoidingView>
  );
}
