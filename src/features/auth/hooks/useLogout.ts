import { useMutation, useQueryClient } from '@tanstack/react-query';

import { useSession } from '@/core/session';

import { logout } from '../api';

const LOGOUT_MUTATION_KEY = ['auth', 'logout'];

export function useLogout() {
  const { endSession } = useSession();
  const queryClient = useQueryClient();
  const mutation = useMutation({
    mutationKey: LOGOUT_MUTATION_KEY,
    mutationFn: async () => {
      try {
        await logout();
      } finally {
        // Aunque el servidor no responda, el usuario pidió salir: la sesión local se cierra igual.
        await endSession();
      }
    },
  });

  // Al terminar, la sesión ya es 'signed-out' en el contexto, pero la pantalla se redibuja
  // después: quien deba navegar tras cerrar sesión debe esperar ese estado, no este retorno.
  function signOut() {
    if (queryClient.isMutating({ mutationKey: LOGOUT_MUTATION_KEY }) === 0) {
      mutation.mutate();
    }
  }

  return { signOut, isSigningOut: mutation.isPending };
}
