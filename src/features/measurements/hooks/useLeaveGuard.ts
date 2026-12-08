import { useState } from 'react';
import { usePreventRemove } from 'expo-router';

// Con cambios sin guardar, salir de la pantalla (botón, gesto o atrás del sistema) se detiene y se
// pregunta. `allowLeaving` es para las salidas propias (guardar, eliminar), que no deben preguntar.
export function useLeaveGuard(hasChanges: boolean) {
  const [isLeaving, setIsLeaving] = useState(false);
  const [blockedLeave, setBlockedLeave] = useState<(() => void) | null>(null);

  const disablePrevention = usePreventRemove(hasChanges && !isLeaving, ({ repeat }) => {
    setBlockedLeave(() => repeat);
  });

  function allowLeaving() {
    setIsLeaving(true);
    disablePrevention();
  }

  function discardChanges() {
    setIsLeaving(true);
    blockedLeave?.();
    setBlockedLeave(null);
  }

  function keepEditing() {
    setBlockedLeave(null);
  }

  return { isAskingToDiscard: blockedLeave !== null, allowLeaving, discardChanges, keepEditing };
}
