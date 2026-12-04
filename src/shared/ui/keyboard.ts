import { Platform } from 'react-native';

// En iOS el teclado se superpone al contenido y hay que dejarle sitio.
export const keyboardBehavior = Platform.OS === 'ios' ? 'padding' : undefined;
