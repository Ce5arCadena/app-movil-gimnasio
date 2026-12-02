import { useEffect, useRef } from 'react';
import { useRouter } from 'expo-router';

import { useSession } from '@/core/session';

import { GO_BACK_LABEL, GO_TO_SIGN_IN_LABEL } from '../messages';
import { useLogout } from './useLogout';

type SignedOutHref = '/login' | '/forgot-password';

// Salidas de "Crea tu contraseña", que se puede abrir con o sin sesión. Usan dismissTo porque
// también sirve si la app se abrió en esta pantalla y no hay otra debajo.
export function useResetPasswordExits() {
  const { state } = useSession();
  const { signOut, isSigningOut } = useLogout();
  const router = useRouter();
  // Destino que espera a que se cierre la sesión: una sola intención a la vez. Es un ref
  // porque no se dibuja; solo lo lee el efecto cuando cambia el estado de la sesión.
  const hrefAfterSignOut = useRef<SignedOutHref | null>(null);

  // El login y "Olvidé mi contraseña" solo existen sin sesión: hasta que las guardas no las
  // habiliten (state 'signed-out' ya dibujado), navegar hacia ellas no tiene efecto.
  useEffect(() => {
    if (hrefAfterSignOut.current !== null && state.status === 'signed-out') {
      router.dismissTo(hrefAfterSignOut.current);
      hrefAfterSignOut.current = null;
    }
  }, [state.status, router]);

  function goSignedOutTo(href: SignedOutHref) {
    if (state.status === 'signed-in') {
      hrefAfterSignOut.current = href;
      signOut();
    } else {
      router.dismissTo(href);
    }
  }

  const goToSignIn = () => goSignedOutTo('/login');
  const goHome = () => router.dismissTo('/');

  return {
    // La salida de quien no termina: con sesión se vuelve a la app sin cerrarla.
    leave:
      state.status === 'signed-in'
        ? { label: GO_BACK_LABEL, onPress: goHome }
        : { label: GO_TO_SIGN_IN_LABEL, onPress: goToSignIn },
    goToSignIn,
    goToForgotPassword: () => goSignedOutTo('/forgot-password'),
    // Mientras sea cierto no se debe ofrecer ninguna salida: al irse, no se llegaría al destino.
    isSigningOut,
  };
}
