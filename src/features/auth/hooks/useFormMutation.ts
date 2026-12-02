import {
  useMutation,
  useQueryClient,
  type MutationKey,
  type UseMutationOptions,
} from '@tanstack/react-query';

import { hasFormErrors, type FormErrors } from '@/core/api';

type UseFormMutationOptions<TInput, TData> = UseMutationOptions<TData, Error, TInput> & {
  // Obligatoria: con ella se sabe si ya hay un envío de este formulario en curso.
  mutationKey: MutationKey;
  // Validación local: si devuelve algún error, no se envía nada.
  findErrors: (input: TInput) => FormErrors<string>;
  // Cada hook debe pasar gcTime: 0. La caché de mutaciones guarda lo enviado (contraseñas o
  // correo incluidos) y por defecto lo retiene 5 minutos tras salir de la pantalla.
  gcTime: 0;
};

// El envío de un formulario: una sola petición a la vez y solo si pasa la validación local.
export function useFormMutation<TInput, TData>({
  findErrors,
  ...mutationOptions
}: UseFormMutationOptions<TInput, TData>) {
  const queryClient = useQueryClient();
  const mutation = useMutation(mutationOptions);

  function submit(input: TInput) {
    // isMutating cambia al instante; isPending solo al redibujar, y dos toques seguidos
    // (o la tecla de envío y el botón) alcanzarían a enviar dos veces.
    if (queryClient.isMutating({ mutationKey: mutationOptions.mutationKey }) > 0) {
      return;
    }
    if (hasFormErrors(findErrors(input))) {
      // El formulario ya muestra qué corregir; se descartan los errores del envío anterior.
      mutation.reset();
      return;
    }
    mutation.mutate(input);
  }

  return {
    mutation,
    submit,
    // Cambia a la vez que los errores del servidor: al enviar, y vuelve a 0 con reset().
    submissionId: mutation.submittedAt,
    isSubmitting: mutation.isPending,
  };
}
