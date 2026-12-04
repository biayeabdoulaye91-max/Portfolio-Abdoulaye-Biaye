"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, Eye, RefreshCw, Users } from "lucide-react";

type Statistiques = {
  pages30Jours: number;
  sessions30Jours: number;
  pagesAujourdhui: number;
  sessionsAujourdhui: number;
  jours: Array<{ date: string; pages: number; sessions: number }>;
  pagesPopulaires: Array<{ chemin: string; pages: number }>;
};

function dateCourte(date: string) {
  return new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
}

export function StatistiquesVisites() {
  const [stats, setStats] = useState<Statistiques | null>(null);
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(true);

  async function charger() {
    setChargement(true);
    setErreur("");
    try {
      const reponse = await fetch("/api/visites", { cache: "no-store" });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Chargement impossible.");
      setStats(resultat as Statistiques);
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Chargement impossible.");
    } finally {
      setChargement(false);
    }
  }

  useEffect(() => { void charger(); }, []);

  const hauteurMax = Math.max(1, ...(stats?.jours.map((jour) => jour.sessions) ?? []));

  return (
    <main className="min-h-screen bg-fond-clair px-4 py-8 text-texte-principal md:px-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-petit font-medium text-accent">Abdoulaye Biaye · Portfolio</p>
            <h1 className="mt-2 text-titre-1">Statistiques des visites</h1>
            <p className="mt-2 text-corps text-texte-secondaire">Fréquentation du site sur les 30 derniers jours.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent"><ArrowLeft size={18} aria-hidden="true" />Médiathèque</Link>
            <button type="button" onClick={() => void charger()} className="inline-flex h-12 items-center gap-2 rounded-champ bg-accent px-5 font-medium text-white hover:bg-accent-survol focus-visible:outline-2 focus-visible:outline-accent" disabled={chargement}><RefreshCw size={18} aria-hidden="true" />Actualiser</button>
          </div>
        </header>

        {erreur && <p className="mb-6 rounded-xl border border-erreur bg-white p-4 text-petit text-erreur" role="alert">{erreur}</p>}
        {!erreur && !stats && chargement && <p className="py-8 text-corps text-texte-secondaire" role="status">Chargement des statistiques…</p>}

        {stats && (
          <>
            <section className="grid gap-4 sm:grid-cols-2" aria-label="Résumé des visites">
              <article className="rounded-carte border border-gris-clair bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 text-accent"><Users size={22} aria-hidden="true" /><h2 className="text-titre-3 text-texte-principal">Visiteurs aujourd’hui</h2></div>
                <p className="mt-4 text-4xl font-bold">{stats.sessionsAujourdhui}</p>
                <p className="mt-1 text-petit text-texte-secondaire">{stats.sessions30Jours} sessions sur 30 jours</p>
              </article>
              <article className="rounded-carte border border-gris-clair bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3 text-accent"><Eye size={22} aria-hidden="true" /><h2 className="text-titre-3 text-texte-principal">Pages consultées aujourd’hui</h2></div>
                <p className="mt-4 text-4xl font-bold">{stats.pagesAujourdhui}</p>
                <p className="mt-1 text-petit text-texte-secondaire">{stats.pages30Jours} pages sur 30 jours</p>
              </article>
            </section>

            <section className="mt-6 rounded-carte border border-gris-clair bg-white p-6 shadow-sm md:p-8" aria-labelledby="visites-par-jour">
              <div className="mb-6 flex items-center gap-3"><Activity size={22} className="text-accent" aria-hidden="true" /><h2 id="visites-par-jour" className="text-titre-2">Visiteurs par jour</h2></div>
              <div className="grid h-48 grid-cols-10 items-end gap-2 sm:grid-cols-[repeat(15,minmax(0,1fr))] md:grid-cols-[repeat(30,minmax(0,1fr))]" role="img" aria-label="Graphique du nombre de visiteurs quotidiens sur 30 jours">
                {stats.jours.map((jour) => <div key={jour.date} className="group flex h-full flex-col items-center justify-end" title={`${dateCourte(jour.date)} : ${jour.sessions} visiteurs`}><div className="w-full rounded-t bg-accent" style={{ height: `${jour.sessions ? Math.max(6, (jour.sessions / hauteurMax) * 100) : 0}%` }} /><span className="sr-only">{dateCourte(jour.date)} : {jour.sessions} visiteurs</span></div>)}
              </div>
              <div className="mt-3 flex justify-between text-petit text-texte-secondaire"><span>{stats.jours[0] ? dateCourte(stats.jours[0].date) : ""}</span><span>Aujourd’hui</span></div>
            </section>

            <section className="mt-6 rounded-carte border border-gris-clair bg-white p-6 shadow-sm md:p-8" aria-labelledby="pages-populaires">
              <h2 id="pages-populaires" className="mb-4 text-titre-2">Pages les plus consultées</h2>
              {stats.pagesPopulaires.length === 0 ? <p className="text-corps text-texte-secondaire">Aucune visite enregistrée pour le moment.</p> : <ul className="divide-y divide-gris-clair">{stats.pagesPopulaires.map((page) => <li key={page.chemin} className="flex items-center justify-between gap-4 py-3"><span className="break-all text-corps">{page.chemin}</span><span className="shrink-0 rounded-pilule bg-secondaire px-3 py-1 text-petit font-medium">{page.pages}</span></li>)}</ul>}
              <p className="mt-5 text-petit text-texte-secondaire">Les visiteurs sont comptés par session de navigation. Aucun nom ni adresse IP n’est enregistré.</p>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
