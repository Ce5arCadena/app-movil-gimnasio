# App móvil de socios

App React Native (Expo) para los socios de un gimnasio. Consume la API Laravel con JWT.
Funciona en **Expo Go** (Android e iOS). Documentación de diseño y contrato en `docs/`.

## Versiones fijadas

| Paquete | Versión |
|---|---|
| Expo SDK | 58 (`expo` ~58.0.26) |
| React / React Native | 19.3.0 / 0.88.1 |
| Expo Router | ~58.0.32 |
| NativeWind / Tailwind CSS | 4.2.7 / 3.4.19 |
| TanStack Query | 5.108.4 |
| expo-secure-store | ~58.0.3 |
| react-native-gifted-charts / react-native-svg | 1.4.83 / 15.16.0 |
| TypeScript | ~6.0.3 |
| Jest / jest-expo / Testing Library | 29.7.0 / 58.0.15 / 14.1.0 |

Instala siempre con `npx expo install <paquete>` para mantener versiones compatibles con el SDK.

## Instalar y levantar

```bash
npm install
cp .env.example .env.development   # y completa los valores (ver abajo)
npm start                          # abre Expo; escanea el QR con Expo Go
```

El celular y la PC deben estar en la **misma red**.

## Variables de entorno

Se leen **solo** en `src/core/config/env.ts`, que valida que existan. Si falta alguna, la app falla al arrancar con un mensaje claro. Nunca llevan secretos (`EXPO_PUBLIC_*` queda dentro del paquete).

| Variable | Desarrollo | Producción |
|---|---|---|
| `EXPO_PUBLIC_APP_ENV` | `development` | `production` |
| `EXPO_PUBLIC_API_URL` | `http://<IP-de-la-PC>:8000/api` | `https://<dominio-real>/api` |
| `EXPO_PUBLIC_DEEP_LINK_SCHEME` | `exp` | esquema propio de la app |

`.env.example` se versiona; `.env.development` **no** (la IP cambia por equipo y red).
Expo carga `.env.development` o `.env.production` según el modo; reinicia con `npx expo start -c` si cambias una variable.

## Probar contra la API local

1. En la API: `php artisan serve --host=0.0.0.0 --port=8000` y puerto 8000 permitido en el cortafuegos de Windows.
2. En la app: `EXPO_PUBLIC_API_URL=http://<IP-de-la-PC>:8000/api` en `.env.development`.
3. Enlaces de los correos: en el `.env` de la API, `URL_MEMBER_APP=exp://<IP-de-la-PC>:8081/--`.
   (En producción sería el esquema propio o enlace universal de la app.)

## Comandos

| Comando | Qué hace |
|---|---|
| `npm start` | Levanta Expo |
| `npm run lint` | ESLint (incluye la regla de dependencias entre carpetas) |
| `npm run typecheck` | TypeScript estricto |
| `npm test` | Jest + Testing Library |
| `npm run format` | Prettier |

## Estructura

```
app/          rutas (Expo Router): archivos cortos que exponen una pantalla
src/core/     api, session, config
src/shared/   ui, theme, lib
src/features/ auth, home, membership, attendance, measurements, profile, access-request
```

Reglas de dependencia (lint): `core` y `shared` no importan de `features`; una funcionalidad solo usa de otra lo que exporta su `index.ts`.
