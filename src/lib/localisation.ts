export type Langue = "fr" | "en";

const SLUGS_ETUDES = new Set(["welcome", "ina-store", "trouve-ton-activite"]);

export function cheminAutreLangue(pathname: string, langue: Langue) {
  const chemin = pathname.replace(/\/+$/, "") || "/";

  if (langue === "fr") {
    const etude = /^\/projets\/([a-z0-9-]+)$/.exec(chemin);
    return etude && SLUGS_ETUDES.has(etude[1]) ? `/en/projects/${etude[1]}` : "/en";
  }

  const etude = /^\/en\/projects\/([a-z0-9-]+)$/.exec(chemin);
  return etude && SLUGS_ETUDES.has(etude[1]) ? `/projets/${etude[1]}` : "/";
}
