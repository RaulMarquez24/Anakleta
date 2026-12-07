// Identificador de versión de la app. En Vercel, VERCEL_GIT_COMMIT_SHA cambia en
// cada despliegue, así que sirve para saber si la app se actualizó o no. En local
// (sin esa variable) muestra "dev".
export const APP_VERSION = (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) || "dev";

// Rama desplegada (útil si no es main, p. ej. una rama de trabajo).
export const APP_REF = process.env.VERCEL_GIT_COMMIT_REF ?? null;

// Hora aproximada de arranque de la instancia (~último despliegue). Se evalúa al
// cargar el módulo (cold start), no en cada petición.
export const APP_BUILT_AT = new Date().toISOString();
