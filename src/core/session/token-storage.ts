import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'auth_token';

// Copia en memoria del token guardado: así getToken responde al instante y todas las peticiones
// ven el mismo valor, sin releer SecureStore (una lectura tardía podía devolver el token ya renovado
// o el viejo y provocar una segunda renovación). SecureStore sigue siendo la única persistencia.
// Es privada a propósito: no se exporta, no vive en el estado de React y nunca se registra.
let cachedToken: string | null = null;

// Falso en un proceso nuevo (hay que leer SecureStore). Tras un guardado o borrado la caché manda,
// aunque SecureStore falle: un borrado fallido no debe resucitar el token descartado al releer.
let cacheIsAuthoritative = false;

// Cada guardado o borrado incrementa la versión. Una lectura que empezó antes no pisa la caché y
// quien esperaba una respuesta puede saber que el almacén cambió mientras tanto.
let storeVersion = 0;

export function getStoreVersion(): number {
  return storeVersion;
}

export async function getStoredToken(): Promise<string | null> {
  if (cacheIsAuthoritative) {
    return cachedToken;
  }
  const versionAtStart = storeVersion;
  try {
    const stored = await SecureStore.getItemAsync(TOKEN_KEY);
    if (versionAtStart === storeVersion) {
      cachedToken = stored;
      cacheIsAuthoritative = true;
    }
    return cachedToken;
  } catch {
    // Si el almacén seguro no se puede leer, lo más seguro es tratar la sesión como inexistente
    // y pedir el login de nuevo, en vez de dejar la app rota o con un token dudoso.
    return null;
  }
}

export async function saveToken(token: string): Promise<void> {
  storeVersion += 1;
  await SecureStore.setItemAsync(TOKEN_KEY, token);
  cachedToken = token;
  cacheIsAuthoritative = true;
  // Una lectura iniciada durante el guardado pudo traer el valor viejo: que no lo escriba.
  storeVersion += 1;
}

// Guarda solo si el almacén no cambió desde `version`. La comprobación y el inicio del guardado
// ocurren en el mismo turno, sin esperas en medio.
export async function saveTokenSince(version: number, token: string): Promise<boolean> {
  if (version !== storeVersion) {
    return false;
  }
  await saveToken(token);
  return true;
}

async function clearToken(): Promise<void> {
  storeVersion += 1;
  // La caché se vacía primero y siempre: aunque el borrado en SecureStore falle,
  // la app no debe seguir usando un token que ya decidió descartar.
  cachedToken = null;
  cacheIsAuthoritative = true;
  await SecureStore.deleteItemAsync(TOKEN_KEY);
}

// Un token residual no debe dejar al usuario atrapado en la sesión: el servidor invalida el token
// con el logout o con la renovación fallida, y al arrancar la sesión siempre se restaura vía refresh,
// sin confiar en el token guardado. Por eso un borrado fallido no se propaga.
export async function clearTokenQuietly(): Promise<void> {
  try {
    await clearToken();
  } catch {
    // Intencionalmente vacío: no se registra nada para no exponer datos del token.
  }
}
