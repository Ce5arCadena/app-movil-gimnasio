# app-movil-gimnasio

App móvil (React Native) para los **socios** de un gimnasio. Consume la API Laravel con JWT (`C:\Users\Asus\Documents\Cesar\Codigos\PHP\api-gimnasio`). El admin usa otra app (la web); esta no tiene nada de admin.

## Antes de escribir código
Lee completo, en este orden:
1. `docs/sdd/app-socios/spec.md`, `plan.md` y `tasks.md`: qué se construye, cómo y en qué fases.
2. `docs/frontend/app-socios.md` y `docs/frontend/README.md`: contrato de la API por pantalla. **Es la fuente de verdad**: no inventes rutas, campos ni mensajes.
3. `docs/design-reference/design-system.md`: base de los tokens (la paleta final está en el plan, sección 5).

`docs/COPIA.md` explica de dónde salen estos documentos. Ante una diferencia con la API, manda la API.

## Cómo se trabaja
- **Fase por fase** (`tasks.md`): marca cada tarea al terminarla y no avances con lint o tipos en rojo.
- **Auto-revisión al cerrar cada fase**: responde por escrito las preguntas del plan (sección 6) en su sección 10, y mejora lo que corresponda.
- **Si dudas del diseño del código, pregunta** al usuario con la duda y las opciones. No lo decidas en silencio.
- **No modifiques la API.** Si algo falta o estorba, anótalo en las observaciones del plan.
- Solo local: nada de builds de tienda ni despliegues. Sin tests nuevos más allá de los que pide el SDD.
- Si `create-expo-app` rechaza la carpeta por no estar vacía, crea el proyecto en una carpeta temporal y muévelo aquí **conservando `docs/` y este archivo**.

## Stack
Expo con TypeScript estricto · Expo Router · NativeWind · TanStack Query · `expo-secure-store` · `react-native-gifted-charts` · Jest con React Native Testing Library · ESLint y Prettier. Debe funcionar en **Expo Go** (nada que exija código nativo propio). Fija las versiones al instalar y anótalas en el README.

## Estructura (por funcionalidad)
```
app/            rutas (Expo Router): archivos cortos que solo exponen una pantalla
src/core/       api (cliente HTTP, interceptor), session, config (env.ts)
src/shared/     ui (componentes base), theme (tokens), lib (funciones puras)
src/features/   auth, home, membership, attendance, measurements, profile, access-request
                cada una: api.ts, types.ts, hooks/, components/, screens/, index.ts
```
Reglas de dependencia (con lint): `core` y `shared` no importan de `features`; una funcionalidad solo usa de otra lo que exporta su `index.ts`.

## Calidad del código
- **Entendible en una lectura**: sin trucos, sin ternarios anidados ni cadenas largas. Mejor unas líneas más que algo ingenioso.
- **Una responsabilidad por componente.** Pantalla compone, hook trae datos y acciones, componente dibuja, `shared/lib` son funciones puras, `api.ts` hace la red.
- **Componer antes que configurar**: `children` y piezas pequeñas, no componentes con muchas banderas booleanas. Reutilizable no es genérico a toda costa: se extrae cuando lo usan dos lugares y mejora la lectura.
- Sin `any`, sin código muerto, sin duplicación evidente, sin números ni textos mágicos repetidos.
- Cada pantalla cubre **cargando, error y vacío**; los `422` se muestran junto a su campo.
- Nada de `useEffect` para derivar datos que se calculan al dibujar. El estado del servidor vive en TanStack Query.
- Comentarios solo para explicar un *porqué* no evidente. Nombres en inglés; textos al usuario en español.

## Seguridad
- Token solo en `expo-secure-store`. Nunca en consola, logs ni almacenamiento común.
- Sin contraseñas guardadas ni registradas. Los tokens de los enlaces tampoco se persisten.
- Las variables `EXPO_PUBLIC_*` quedan dentro del paquete: **nunca llevan secretos**.
- Lo que el backend calcula (saldo, vigencia, días, estado de asistencia) se muestra, no se recalcula. Las horas se muestran tal como llegan, sin convertir zona.

## Configuración por entorno
Todo lo que cambia entre desarrollo y producción vive en variables, leídas **solo** en `src/core/config/env.ts` (valida y falla con mensaje claro): `EXPO_PUBLIC_APP_ENV`, `EXPO_PUBLIC_API_URL`, `EXPO_PUBLIC_DEEP_LINK_SCHEME`. `.env.example` se versiona; `.env.development` no (la IP cambia). Cambiar de entorno es cambiar variables, nunca código.

## Probar contra la API local
- API: `php artisan serve --host=0.0.0.0 --port=8000` y puerto 8000 permitido en el cortafuegos.
- App: `EXPO_PUBLIC_API_URL=http://<IP-de-la-PC>:8000/api`, celular en la misma red con Expo Go.
- Enlaces de los correos: en el `.env` de la API, `URL_MEMBER_APP=exp://<IP-de-la-PC>:8081/--`.

## Verificación independiente
Otro agente prueba lo que se construya, según `docs/sdd/verificacion/`. Quien implementa **no da por verificado** un criterio de aceptación: lo deja listo y lo comprueba el probador.

## Comandos
Instalar: `npm install` · Levantar: `npm start` · Lint: `npm run lint` · Tipos: `npm run typecheck` · Tests: `npm test` · Formato: `npm run format`.
