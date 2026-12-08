import { useEffect } from 'react';

import { TOAST_DURATION_MS } from '@/shared/ui';

import { findNoticeLook } from '../measurement-notice';

// El aviso llega como parámetro de ruta desde el formulario. Pasado el tiempo se pide quitar el
// parámetro (onShown), para que no reaparezca al volver a esta pantalla.
export function useMeasurementNotice(notice: string | undefined, onShown: () => void) {
  const look = findNoticeLook(notice);

  // Es un efecto porque programa un temporizador (y lo limpia al cambiar el aviso o desmontar);
  // no deriva ningún dato.
  useEffect(() => {
    if (look === null) {
      return;
    }
    const timer = setTimeout(onShown, TOAST_DURATION_MS);
    return () => clearTimeout(timer);
  }, [look, onShown]);

  return look;
}
