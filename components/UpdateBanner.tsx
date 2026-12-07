"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { CLIENT_BUILD_ID } from "@/lib/version";

// Avisa cuando hay una versión nueva desplegada (compara el build que cargó el
// navegador con el del servidor) y ofrece recargar. Útil sobre todo en la PWA
// instalada, donde no te enteras de los cambios al volver.
export function UpdateBanner() {
  const [stale, setStale] = useState(false);

  useEffect(() => {
    if (CLIENT_BUILD_ID === "dev") return; // en local no molesta
    let active = true;

    const check = async () => {
      try {
        const r = await fetch("/api/version", { cache: "no-store" });
        if (!r.ok) return;
        const j = (await r.json()) as { build?: string };
        if (active && j.build && j.build !== CLIENT_BUILD_ID) setStale(true);
      } catch {
        /* sin conexión: reintenta luego */
      }
    };

    check();
    const id = setInterval(check, 60_000);
    const onVis = () => document.visibilityState === "visible" && check();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      active = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  if (!stale) return null;

  return (
    <button
      onClick={() => window.location.reload()}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-center gap-2 bg-gold px-4 py-2 text-sm font-extrabold text-banner-dark shadow-lg"
    >
      <RefreshCw className="h-4 w-4" />
      Hay una versión nueva · toca para actualizar
    </button>
  );
}
