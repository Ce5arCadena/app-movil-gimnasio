import { parseEnv } from './parse-env';

const validRaw = {
  EXPO_PUBLIC_APP_ENV: 'development',
  EXPO_PUBLIC_API_URL: 'http://192.168.0.10:8000/api/',
  EXPO_PUBLIC_DEEP_LINK_SCHEME: 'exp',
};

describe('parseEnv', () => {
  it('lee los valores y quita la barra final de la URL', () => {
    expect(parseEnv(validRaw)).toEqual({
      appEnv: 'development',
      apiUrl: 'http://192.168.0.10:8000/api',
      deepLinkScheme: 'exp',
    });
  });

  it('falla con mensaje claro si falta una variable', () => {
    const raw = { ...validRaw, EXPO_PUBLIC_API_URL: undefined };
    expect(() => parseEnv(raw)).toThrow('Falta EXPO_PUBLIC_API_URL; copia .env.example');
  });

  it('falla si la URL no es http o https', () => {
    const raw = { ...validRaw, EXPO_PUBLIC_API_URL: 'ftp://servidor/api' };
    expect(() => parseEnv(raw)).toThrow('EXPO_PUBLIC_API_URL debe empezar con http');
  });

  it('falla si el entorno no es conocido', () => {
    const raw = { ...validRaw, EXPO_PUBLIC_APP_ENV: 'staging' };
    expect(() => parseEnv(raw)).toThrow('EXPO_PUBLIC_APP_ENV debe ser');
  });
});
