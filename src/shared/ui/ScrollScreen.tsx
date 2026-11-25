import { ScrollView } from 'react-native';

import { Screen, type ScreenProps } from './Screen';

// Único scroll de la pantalla.
export function ScrollScreen({ children }: ScreenProps) {
  return (
    <Screen>
      <ScrollView contentContainerClassName="gap-md" keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </Screen>
  );
}
