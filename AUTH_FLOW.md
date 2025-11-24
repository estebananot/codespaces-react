# Flujo de autenticación seguro (diseño)

Este documento describe el flujo de autenticación recomendado para la aplicación, pensado para cuando añadas un backend. Incluye recomendaciones de almacenamiento, endpoints esperados y ejemplos de integración con el cliente.

## Resumen
- Almacenar `refresh token` en cookie `HttpOnly; Secure; SameSite=Lax` para evitar acceso desde JavaScript.
- Mantener `access token` en memoria en el cliente (React state / context). El `access token` tiene corta vida (p. ej. 5-15 minutos).
- Cuando el `access token` expira, el cliente llama a `POST /auth/refresh` (cookies se envían automáticamente) para obtener un nuevo `access token`.
- Logout borra/invalidar el refresh token en el servidor mediante `POST /auth/logout`.

## Endpoints esperados (server)
- `POST /auth/login` — body: `{ username, password }`. Responde con `200` y devuelve un `accessToken` opcional. Además el servidor debe setear cookie `refresh` HttpOnly.
- `POST /auth/refresh` — lee cookie `refresh`, valida en servidor, responde `{ accessToken }` o `401` si inválido.
- `POST /auth/logout` — invalida refresh token (borra cookie, revoca en DB).

## Cliente: comportamiento
1. Login:
   - Cliente envía credenciales a `/auth/login`.
   - Servidor valida y responde con cookie `refresh` HttpOnly; opcionalmente devuelve `accessToken`.
   - Cliente guarda `accessToken` en memoria (via AuthProvider) y marca sesión activa.

2. Peticiones protegidas:
   - Cliente añade header `Authorization: Bearer <accessToken>` si tiene access token en memoria.
   - Si petición responde `401`, el cliente llama `/auth/refresh`.
   - Si refresh devuelve `accessToken`, reintenta la petición original con nuevo token.
   - Si refresh falla, fuerza logout y redirige a login.

3. Logout:
   - Cliente llama `/auth/logout`.
   - Servidor borra refresh token y expira cookie.
   - Cliente limpia `accessToken` en memoria y redirige a login.

## Seguridad adicional
- Rotación de refresh tokens: al usar `/auth/refresh`, el servidor debe emitir un nuevo refresh token y revocar el anterior (mitiga replay attacks).
- Guardar en DB `hash(refreshToken)` y asociarlo a device/user.
- CSRF: si usas cookies, añade token anti-CSRF (double submit cookie) o confía en `SameSite` para casos simples.
- HTTPS obligatorio en producción.
- Limitar origenes en CORS y permitir `credentials` solo para orígenes confiables.

## Integración práctica (pasos)
1. Implementa endpoints `login/refresh/logout` en tu backend.
2. Actualiza `src/auth/AuthProvider.tsx` para consumirlos (ya hay un esqueleto en el repo).
3. Reemplaza persistencia demo (localStorage) por el flujo de refresh.
4. Usa `src/lib/api.ts` (fetchWithAuth) para todas las peticiones a APIs protegidas.
