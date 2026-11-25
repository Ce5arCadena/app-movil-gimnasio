import type { RefreshResult } from './types';

// Varias peticiones con 401 a la vez comparten una sola renovación (CA4).
export function createSharedRefresh(
  refresh: () => Promise<RefreshResult>,
): () => Promise<RefreshResult> {
  let inFlight: Promise<RefreshResult> | null = null;

  return function sharedRefresh() {
    if (inFlight === null) {
      inFlight = refresh().finally(() => {
        inFlight = null;
      });
    }
    return inFlight;
  };
}
