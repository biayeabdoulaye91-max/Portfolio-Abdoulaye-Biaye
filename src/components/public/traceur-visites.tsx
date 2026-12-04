"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const CLE_SESSION = "portfolio-session-visite";

// Enregistre les pages consultées sans collecter de nom, d’adresse IP ou d’appareil.
export function TraceurVisites() {
  const chemin = usePathname();

  useEffect(() => {
    if (!chemin || chemin.startsWith("/admin") || chemin.startsWith("/api")) return;

    try {
      let sessionId = window.sessionStorage.getItem(CLE_SESSION);
      if (!sessionId) {
        sessionId = window.crypto.randomUUID();
        window.sessionStorage.setItem(CLE_SESSION, sessionId);
      }

      void fetch("/api/visites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, chemin }),
        keepalive: true,
      }).catch(() => undefined);
    } catch {
      // Le site reste utilisable si le navigateur bloque le stockage local.
    }
  }, [chemin]);

  return null;
}
