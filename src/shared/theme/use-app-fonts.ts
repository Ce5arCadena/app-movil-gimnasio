import { useFonts } from '@expo-google-fonts/poppins';

import { fontFiles } from './typography';

// Devuelve true cuando las fuentes terminaron de cargar (o fallaron: se usa la del sistema).
export function useAppFonts(): boolean {
  const [loaded, error] = useFonts(fontFiles);
  return loaded || error !== null;
}
