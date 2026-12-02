import type { ResetLink } from './types';

const RESET_LINK_PATH = /(^|\/)reset-password\/?$/;

// Con un enlace con esquema (exp:// o el de la app), Expo Router decodifica la consulta y la vuelve
// a unir sin codificar: el "+" de un correo acaba en espacio y un "&" o "#" cortan el valor. Una
// ruta que empieza por "/" la usa sin tocar. Los demás enlaces no se tocan.
export function toResetPasswordRoute(url: string): string {
  const [path = '', ...queryParts] = url.split('?');
  if (!RESET_LINK_PATH.test(path)) {
    return url;
  }
  const query = queryParts
    .join('?')
    // Al leer la ruta, un "+" sin codificar sería un espacio, que un correo no lleva.
    .replaceAll('+', '%2B')
    // useLocalSearchParams decodifica por segunda vez: el "%" literal va codificado dos veces.
    .replaceAll('%25', '%2525');
  return `/reset-password?${query}`;
}

// Un parámetro ausente no es texto y uno repetido llega como lista.
function readValue(param: string | string[] | undefined): string | null {
  if (typeof param !== 'string' || param === '') {
    return null;
  }
  return param;
}

// null significa enlace incompleto o dañado.
export function readResetLink(
  params: Record<string, string | string[] | undefined>,
): ResetLink | null {
  const token = readValue(params.token);
  const email = readValue(params.email);
  if (token === null || email === null) {
    return null;
  }
  return { token, email };
}
