"use client";

import { useState } from "react";
import { LockKeyhole, AlertCircle } from "lucide-react";

export default function ConnexionAdmin() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [erreur, setErreur] = useState("");
  const [chargement, setChargement] = useState(false);

  async function connecter(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreur("");
    setChargement(true);
    try {
      const reponse = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: motDePasse }),
      });
      const resultat = await reponse.json();
      if (!reponse.ok) throw new Error(resultat.error ?? "Connexion impossible.");
      window.location.assign("/admin");
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Connexion impossible.");
    } finally {
      setChargement(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-fond-clair px-4 py-12 text-texte-principal">
      <section className="w-full max-w-md rounded-carte border border-gris-clair bg-white p-8 shadow-carte">
        <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-principal text-xl font-bold text-white" aria-hidden="true">
          A<span className="text-accent">B</span>
        </div>
        <p className="mb-2 text-petit font-medium text-accent">Espace privé</p>
        <h1 className="text-titre-2">Connexion Admin</h1>
        <p className="mt-3 text-corps text-texte-secondaire">Connecte-toi avec le compte administrateur du portfolio.</p>

        <form onSubmit={connecter} className="mt-8 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="admin-email" className="text-corps">E-mail</label>
            <input id="admin-email" type="email" autoComplete="username" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-xl border border-gris-moyen bg-white px-4 focus-visible:outline-2 focus-visible:outline-accent" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="admin-password" className="text-corps">Mot de passe</label>
            <input id="admin-password" type="password" autoComplete="current-password" required maxLength={256} value={motDePasse} onChange={(event) => setMotDePasse(event.target.value)} className="h-12 rounded-xl border border-gris-moyen bg-white px-4 focus-visible:outline-2 focus-visible:outline-accent" />
          </div>
          {erreur && <p className="flex items-start gap-2 text-petit text-erreur" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{erreur}</p>}
          <button type="submit" disabled={chargement} className="inline-flex h-12 items-center justify-center gap-2 rounded-champ bg-accent px-6 font-medium text-white transition-colors duration-200 hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen">
            <LockKeyhole size={18} aria-hidden="true" />
            {chargement ? "Connexion…" : "Se connecter"}
          </button>
        </form>
      </section>
    </main>
  );
}
