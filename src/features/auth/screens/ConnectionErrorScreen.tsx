import { NETWORK_ERROR_MESSAGE } from '@/core/api';
import { useSession } from '@/core/session';
import { Button, ErrorState, Screen } from '@/shared/ui';

import { GO_TO_SIGN_IN_LABEL } from '../messages';

export function ConnectionErrorScreen() {
  const { retryRestore, endSession } = useSession();

  return (
    <Screen>
      <ErrorState message={NETWORK_ERROR_MESSAGE} onRetry={retryRestore} />
      {/* Salida por si el fallo no se resuelve reintentando. */}
      <Button label={GO_TO_SIGN_IN_LABEL} onPress={() => void endSession()} variant="secondary" />
    </Screen>
  );
}
