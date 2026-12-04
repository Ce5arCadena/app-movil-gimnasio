import { focusManager } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

function handleAppStateChange(status: AppStateStatus) {
  focusManager.setFocused(status === 'active');
}

// En el celular no existe "foco de ventana": sin esto TanStack nunca se entera de que la app volvió
// a primer plano. Al volver se refrescan las consultas activas (p. ej. el estado de hoy tras la medianoche).
export function useRefetchOnAppFocus() {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);
    return () => subscription.remove();
  }, []);
}
