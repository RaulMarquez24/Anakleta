// Versión de la app.
//
// APP_VERSION: número que gestionas TÚ. Súbelo a mano (p. ej. 1.0.1) cuando
// quieras marcar una versión; es lo que se muestra en Perfil.
export const APP_VERSION = "1.0.0";

// BUILD_ID: identificador del despliegue (commit de Vercel). Cambia solo en cada
// deploy y sirve para detectar que hay una versión nueva. En servidor.
export const BUILD_ID = (process.env.VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) || "dev";

// Igual que BUILD_ID pero disponible en el navegador (Vercel lo expone como
// NEXT_PUBLIC_*). Lo usa el aviso de "versión nueva".
export const CLIENT_BUILD_ID =
  (process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA ?? "").slice(0, 7) || "dev";

// Rama desplegada (útil si no es main, p. ej. una rama de trabajo).
export const APP_REF = process.env.VERCEL_GIT_COMMIT_REF ?? null;
