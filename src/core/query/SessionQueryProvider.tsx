import { QueryClientProvider } from '@tanstack/react-query';
import { useEffect, type ReactNode } from 'react';

import { useSession } from '../session';
import { queryClient } from './query-client';
import { useRefetchOnAppFocus } from './useRefetchOnAppFocus';

// Debe ir dentro de SessionProvider.
export function SessionQueryProvider({ children }: { children: ReactNode }) {
  const { state } = useSession();
  const isSignedOut = state.status === 'signed-out';

  useRefetchOnAppFocus();

  // Toda forma de perder la sesión termina en "signed-out": vaciar aquí las cubre todas y evita que
  // los datos de una cuenta se muestren a la siguiente.
  useEffect(() => {
    if (isSignedOut) {
      queryClient.clear();
    }
  }, [isSignedOut]);

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}
