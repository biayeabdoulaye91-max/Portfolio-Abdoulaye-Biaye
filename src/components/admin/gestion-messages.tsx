"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Inbox, LogOut, Mail, RefreshCw } from "lucide-react";

type MessageContact = { id: string; name: string; email: string; message: string; created_at: string };
type ReponseMessages = { messages: MessageContact[]; total: number | null; error?: string };
const TAILLE_PAGE = 50;

function dateMessage(date: string) {
  const valeur = new Date(date);
  return Number.isNaN(valeur.getTime()) ? "Date indisponible" : new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" }).format(valeur);
}

export function GestionMessages() {
  const [messages, setMessages] = useState<MessageContact[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [chargement, setChargement] = useState(true);
  const [chargementAnciens, setChargementAnciens] = useState(false);
  const [erreur, setErreur] = useState("");

  const charger = useCallback(async (offset = 0, ajouter = false) => {
    if (ajouter) setChargementAnciens(true);
    else setChargement(true);
    setErreur("");
    try {
      const reponse = await fetch(`/api/admin/messages?offset=${offset}`, { cache: "no-store" });
      const resultat = await reponse.json() as ReponseMessages;
      if (!reponse.ok) throw new Error(resultat.error ?? "Chargement des messages impossible.");
      setMessages((precedents) => ajouter ? [...precedents, ...resultat.messages] : resultat.messages);
      setTotal(resultat.total);
    } catch (cause) {
      setErreur(cause instanceof Error ? cause.message : "Chargement des messages impossible.");
    } finally {
      setChargement(false);
      setChargementAnciens(false);
    }
  }, []);

  useEffect(() => { void charger(); }, [charger]);

  const peutChargerPlus = total === null ? messages.length > 0 && messages.length % TAILLE_PAGE === 0 : messages.length < total;

  return (
    <main className="min-h-screen bg-fond-clair px-4 py-8 text-texte-principal md:px-8 md:py-12">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-petit font-medium text-accent">Abdoulaye Biaye · Portfolio</p>
            <h1 className="mt-2 text-titre-1">Messages</h1>
            <p className="mt-2 text-corps text-texte-secondaire">Les messages envoyés depuis le formulaire de contact.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/admin" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent"><ArrowLeft size={18} aria-hidden="true" />Médiathèque</Link>
            <button type="button" onClick={() => void charger()} disabled={chargement} className="inline-flex h-12 items-center gap-2 rounded-champ bg-accent px-5 font-medium text-white hover:bg-accent-survol disabled:cursor-not-allowed disabled:bg-gris-clair disabled:text-gris-moyen"><RefreshCw size={18} aria-hidden="true" />Actualiser</button>
            <form action="/api/admin/auth/logout" method="post"><button type="submit" className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire focus-visible:outline-2 focus-visible:outline-accent"><LogOut size={18} aria-hidden="true" />Déconnexion</button></form>
          </div>
        </header>

        <section aria-labelledby="liste-messages-titre">
          <div className="mb-5 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondaire text-accent" aria-hidden="true"><Inbox size={22} /></span>
            <div>
              <h2 id="liste-messages-titre" className="text-titre-2">Messages reçus</h2>
              {total !== null && <p className="text-petit text-texte-secondaire">{total} message{total > 1 ? "s" : ""}</p>}
            </div>
          </div>

          {erreur && <p className="mb-5 rounded-xl border border-erreur bg-white p-4 text-petit text-erreur" role="alert">{erreur}</p>}
          {chargement ? <p className="py-8 text-corps text-texte-secondaire" role="status">Chargement des messages…</p> : messages.length === 0 ? (
            <div className="rounded-carte border border-dashed border-gris-moyen bg-white p-8 text-center">
              <p className="text-corps text-texte-secondaire">Aucun message pour le moment.</p>
              <p className="mt-2 text-petit text-texte-secondaire">Les prochains messages envoyés depuis le formulaire apparaîtront ici.</p>
            </div>
          ) : (
            <div className="grid gap-4">
              {messages.map((message) => (
                <article key={message.id} className="rounded-carte border border-gris-clair bg-white p-5 shadow-sm md:p-6">
                  <header className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="text-titre-3">{message.name}</h3>
                      <a href={`mailto:${message.email}`} className="mt-1 inline-flex items-center gap-2 break-all text-petit text-accent underline underline-offset-4"><Mail size={15} aria-hidden="true" />{message.email}</a>
                    </div>
                    <time dateTime={message.created_at} className="text-petit text-texte-secondaire">{dateMessage(message.created_at)}</time>
                  </header>
                  <p className="mt-4 whitespace-pre-wrap break-words text-corps leading-relaxed">{message.message}</p>
                </article>
              ))}
            </div>
          )}

          {!chargement && peutChargerPlus && <div className="mt-6 text-center"><button type="button" onClick={() => void charger(messages.length, true)} disabled={chargementAnciens} className="inline-flex h-12 items-center gap-2 rounded-champ border-2 border-principale px-5 font-medium hover:bg-secondaire disabled:opacity-60">{chargementAnciens ? "Chargement…" : "Charger les messages plus anciens"}</button></div>}
        </section>
      </div>
    </main>
  );
}
