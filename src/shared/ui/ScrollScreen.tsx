import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import { Screen, type ScreenProps } from './Screen';

// En iOS el teclado se superpone al contenido y hay que dejarle sitio.
const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;

// Único scroll de la pantalla. KeyboardAvoidingView va por fuera de Screen para medir desde el
// borde de la ventana; más adentro no contaría el área segura ni el margen.
export function ScrollScreen({ children }: ScreenProps) {
  return (
    <KeyboardAvoidingView behavior={keyboardBehavior} className="flex-1">
      <Screen>
        <ScrollView contentContainerClassName="gap-md" keyboardShouldPersistTaps="handled">
          {children}
        </ScrollView>
      </Screen>
    </KeyboardAvoidingView>
  );
}
