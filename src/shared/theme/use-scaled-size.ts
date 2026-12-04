import { useWindowDimensions } from 'react-native';

import { scaleSize } from './scale-size';

// Devuelve la función que escala una medida base según el ancho actual de pantalla.
export function useScaledSize(): (base: number) => number {
  const { width } = useWindowDimensions();
  return (base) => scaleSize(base, width);
}
