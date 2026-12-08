// Agrega el token de sesión a todas las llamadas a la API (axios y fetch)
// y cierra la sesión si la API dice que el token ya no sirve.
// Se activa una sola vez desde main.tsx.
import axios, { AxiosError, AxiosHeaders } from "axios";

const API_URL: string = import.meta.env.VITE_API_URL ?? "";

const leerCookie = (nombre: string): string | null => {
  const fila = document.cookie.split("; ").find((r) => r.startsWith(`${nombre}=`));
  return fila ? decodeURIComponent(fila.split("=")[1]) : null;
};

const borrarCookie = (nombre: string) => {
  document.cookie = `${nombre}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
};

// Solo a nuestra API: nunca mandar el token a otros sitios (feriados, etc.)
const esDeLaApi = (url: string | undefined): boolean =>
  !!url && !!API_URL && url.startsWith(API_URL);

// Un 401 de la autenticación JWT trae "WWW-Authenticate: Bearer".
// Los 401 que devuelven los controladores (contraseña incorrecta) no la traen.
const esSesionVencida = (status: number, wwwAuthenticate: string | null | undefined) =>
  status === 401 && !!wwwAuthenticate && wwwAuthenticate.toLowerCase().startsWith("bearer");

let cerrando = false;
const cerrarSesion = () => {
  if (cerrando) return;
  cerrando = true;
  borrarCookie("token");
  borrarCookie("usuario");
  if (window.location.pathname !== "/login") {
    window.location.assign("/login");
  }
};

let activada = false;

export const activarAutenticacionApi = () => {
  if (activada) return;
  activada = true;

  // ── axios ──────────────────────────────────────────────
  axios.interceptors.request.use((config) => {
    const url = axios.getUri(config);
    const token = leerCookie("token");
    if (token && esDeLaApi(url)) {
      const headers = AxiosHeaders.from(config.headers);
      if (!headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);
      config.headers = headers;
    }
    return config;
  });

  axios.interceptors.response.use(
    (respuesta) => respuesta,
    (error: AxiosError) => {
      const r = error.response;
      if (r && esDeLaApi(error.config ? axios.getUri(error.config) : undefined)) {
        const www = (r.headers as Record<string, string | undefined>)["www-authenticate"];
        if (esSesionVencida(r.status, www)) cerrarSesion();
      }
      return Promise.reject(error);
    }
  );

  // ── fetch ──────────────────────────────────────────────
  const fetchOriginal = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    if (!esDeLaApi(url)) return fetchOriginal(input, init);

    const token = leerCookie("token");
    const headers = new Headers(init?.headers ?? (input instanceof Request ? input.headers : undefined));
    if (token && !headers.has("Authorization")) headers.set("Authorization", `Bearer ${token}`);

    const respuesta = await fetchOriginal(input, { ...init, headers });
    if (esSesionVencida(respuesta.status, respuesta.headers.get("WWW-Authenticate"))) cerrarSesion();
    return respuesta;
  };
};
