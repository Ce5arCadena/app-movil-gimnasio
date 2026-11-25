export type AppEnvName = 'development' | 'production';

export type Env = {
  appEnv: AppEnvName;
  apiUrl: string;
  deepLinkScheme: string;
};

export type RawEnv = {
  EXPO_PUBLIC_APP_ENV?: string;
  EXPO_PUBLIC_API_URL?: string;
  EXPO_PUBLIC_DEEP_LINK_SCHEME?: string;
};

const APP_ENV_NAMES: readonly string[] = ['development', 'production'];
const MISSING_HINT = 'copia .env.example a .env.development y completa los valores';

function requireValue(raw: RawEnv, name: keyof RawEnv): string {
  const value = raw[name]?.trim();
  if (!value) {
    throw new Error(`Falta ${name}; ${MISSING_HINT}.`);
  }
  return value;
}

function parseAppEnv(value: string): AppEnvName {
  if (value === 'development' || value === 'production') {
    return value;
  }
  throw new Error(
    `EXPO_PUBLIC_APP_ENV debe ser ${APP_ENV_NAMES.join(' o ')}; recibido "${value}".`,
  );
}

function parseApiUrl(value: string): string {
  const hasHttpScheme = value.startsWith('http://') || value.startsWith('https://');
  if (!hasHttpScheme) {
    throw new Error('EXPO_PUBLIC_API_URL debe empezar con http:// o https://.');
  }
  return value.replace(/\/+$/, '');
}

export function parseEnv(raw: RawEnv): Env {
  return {
    appEnv: parseAppEnv(requireValue(raw, 'EXPO_PUBLIC_APP_ENV')),
    apiUrl: parseApiUrl(requireValue(raw, 'EXPO_PUBLIC_API_URL')),
    deepLinkScheme: requireValue(raw, 'EXPO_PUBLIC_DEEP_LINK_SCHEME'),
  };
}
