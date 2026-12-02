import { useCallback } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';

// Una dirección desconocida no cambia de pantalla: se vuelve a la que ya estaba. Si la app se
// abrió con ella no hay ninguna: va al inicio, y de ahí las guardas llevan a donde corresponda.
export default function NotFoundRoute() {
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      if (router.canGoBack()) {
        router.back();
      } else {
        router.replace('/');
      }
    }, [router]),
  );

  return null;
}
