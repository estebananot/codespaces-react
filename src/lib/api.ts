// Wrapper fetch que incorpora lógica de refresh token.
// Diseño pensado para backends que guardan refresh token en cookie HttpOnly.
// - Hace peticiones con `credentials: 'include'` para enviar cookies.
// - Si recibe 401 intenta `POST /auth/refresh` para obtener nuevo access token.
// - Si refresh falla, llama a `onUnauthenticated` (ej. para forzar logout).

let _accessToken: string | null = null;

export function setAccessToken(token: string | null) {
  _accessToken = token;
}

export function getAccessToken() {
  return _accessToken;
}

export async function fetchWithAuth(input: RequestInfo, init: RequestInit = {}, onUnauthenticated?: () => void) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };

  if (_accessToken) {
    headers['Authorization'] = `Bearer ${_accessToken}`;
  }

  const opts: RequestInit = {
    ...init,
    headers: { ...(init.headers as any), ...headers },
    credentials: 'include', // importante si usas cookies HttpOnly para refresh token
  };

  let res = await fetch(input, opts);

  if (res.status === 401) {
    // intentar refresh
    try {
      const r = await fetch('/auth/refresh', { method: 'POST', credentials: 'include' });
      if (r.ok) {
        const data = await r.json(); // { accessToken }
        if (data?.accessToken) {
          setAccessToken(data.accessToken);
          // reintentar la petición original con nuevo token
          const retryHeaders = { ...(opts.headers as any), Authorization: `Bearer ${data.accessToken}` };
          const retryOpts = { ...opts, headers: retryHeaders };
          res = await fetch(input, retryOpts);
          return res;
        }
      }
    } catch (e) {
      // ignore and fallthrough to unauth
    }

    // refresh falló
    if (onUnauthenticated) onUnauthenticated();
  }

  return res;
}

// Nota: en entorno de desarrollo sin backend real, este archivo funciona como plantilla.
// Asegúrate de implementar los endpoints `/auth/refresh`, `/auth/login` y `/auth/logout` en el backend.
