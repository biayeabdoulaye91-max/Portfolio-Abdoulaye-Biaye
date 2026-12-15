"use client";

import { useState } from "react";
import { Mail, Instagram, Linkedin, Github, Share2, Send, AlertCircle, CheckCircle2, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";
import type { LienSocialPublie, ProfilPublie } from "@/lib/contenus-publics";
import type { Langue } from "@/lib/localisation";

const email = "abdoulaye.biaye.ref@gmail.com";
const instagramLien = "https://www.instagram.com/abdoulaye_biaye07";
const linkedinLien = "https://www.linkedin.com/in/abdoulaye-biaye-98a898348/";

const styleChamp =
  "h-12 w-full rounded-champ border border-gris-moyen bg-white px-4 text-corps text-texte-principal placeholder:text-gris-moyen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

function ErreurChamp({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="flex items-center gap-2 text-petit text-erreur" role="alert">
      <AlertCircle size={16} aria-hidden="true" />
      {message}
    </p>
  );
}

function LienCoordonnees({
  icone: Icone,
  label,
  valeur,
  href,
  externe,
}: {
  icone: LucideIcon;
  label: string;
  valeur: string;
  href: string;
  externe?: boolean;
}) {
  return (
    <div className="flex items-center gap-4 rounded-carte border border-gris-clair bg-white p-4 shadow-sm">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-champ bg-secondaire text-accent" aria-hidden="true">
        <Icone size={20} />
      </span>
      <div className="min-w-0">
        <p className="text-petit text-texte-secondaire">{label}</p>
        <a
          href={href}
          className="break-words text-corps text-accent underline underline-offset-4 transition-colors duration-200 hover:text-accent-survol focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {valeur}
        </a>
      </div>
    </div>
  );
}

export function Contact({ profil, liensSociaux, langue = "fr" }: { profil?: ProfilPublie | null; liensSociaux?: LienSocialPublie[]; langue?: Langue }) {
  const emailAffiche = profil ? profil.email ?? "" : email;
  const reseaux = profil ? (liensSociaux ?? []).filter((lien) => !lien.plateforme.toLocaleLowerCase().includes("whatsapp")) : [
    { id: "instagram", plateforme: "Instagram", libelle: "@abdoulaye_biaye07", url: instagramLien },
    { id: "linkedin", plateforme: "LinkedIn", libelle: "Abdoulaye Biaye", url: linkedinLien },
  ];
  const [nom, setNom] = useState("");
  const [emailForm, setEmailForm] = useState("");
  const [message, setMessage] = useState("");
  const [siteWeb, setSiteWeb] = useState("");
  const [erreurs, setErreurs] = useState<{ nom?: string; email?: string; message?: string }>({});
  const [envoiEnCours, setEnvoiEnCours] = useState(false);
  const [envoye, setEnvoye] = useState(false);
  const [erreurEnvoi, setErreurEnvoi] = useState("");
  const texte = langue === "en"
    ? {
        nomRequis: "Please enter your name.",
        nomLong: "Your name must be 120 characters or fewer.",
        emailRequis: "Please enter your email address.",
        emailInvalide: "Please enter a valid email address.",
        messageRequis: "Please write a message.",
        messageCourt: "Your message must contain at least 10 characters.",
        messageLong: "Your message must be 5,000 characters or fewer.",
        limite: "Too many messages have been sent from this connection. Please try again later.",
        echec: "I couldn't send your message. Please try again or contact me directly by email.",
        emailLien: "Email me",
        tag: "Let's talk about your project",
        description: "Have a question or an idea to bring to life? Write to me, and I'll get back to you as soon as possible.",
        contact: "Connect with me",
        envoyer: "Send me a message",
        merci: "Thank you for your message!",
        recu: "Your message has been received. I'll get back to you as soon as possible.",
        confidentialite: "Your contact details will only be used to reply to you.",
        nom: "Name",
        email: "Email",
        message: "Message",
        envoi: "Sending…",
        envoyerAction: "Send message",
      }
    : {
        nomRequis: "Veuillez indiquer votre nom.",
        nomLong: "Le nom ne peut pas dépasser 120 caractères.",
        emailRequis: "Veuillez indiquer votre e-mail.",
        emailInvalide: "Veuillez indiquer un e-mail valide.",
        messageRequis: "Veuillez écrire un message.",
        messageCourt: "Votre message doit contenir au moins 10 caractères.",
        messageLong: "Le message ne peut pas dépasser 5 000 caractères.",
        limite: "Trop de messages ont été envoyés depuis cette connexion. Réessayez plus tard.",
        echec: "Je n'ai pas pu envoyer votre message. Réessayez ou contactez-moi directement par e-mail.",
        emailLien: "Écrire par e-mail",
        tag: "Parlons de votre projet",
        description: "Une question ou une idée à concrétiser ? Écrivez-moi, je vous répondrai dès que possible.",
        contact: "Retrouvons-nous",
        envoyer: "Envoyez-moi un message",
        merci: "Merci pour votre message !",
        recu: "Votre demande a bien été reçue. Je reviendrai vers vous dès que possible.",
        confidentialite: "Vos coordonnées servent uniquement à vous répondre.",
        nom: "Nom",
        email: "E-mail",
        message: "Message",
        envoi: "Envoi en cours…",
        envoyerAction: "Envoyer le message",
      };

  function valider() {
    const nouvellesErreurs: typeof erreurs = {};
    if (!nom.trim()) nouvellesErreurs.nom = texte.nomRequis;
    else if (nom.trim().length > 120) nouvellesErreurs.nom = texte.nomLong;

    if (!emailForm.trim()) nouvellesErreurs.email = texte.emailRequis;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailForm.trim()) || emailForm.trim().length > 254) {
      nouvellesErreurs.email = texte.emailInvalide;
    }

    if (!message.trim()) nouvellesErreurs.message = texte.messageRequis;
    else if (message.trim().length < 10) nouvellesErreurs.message = texte.messageCourt;
    else if (message.trim().length > 5000) nouvellesErreurs.message = texte.messageLong;

    return nouvellesErreurs;
  }

  async function gererEnvoi(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreurEnvoi("");
    const nouvellesErreurs = valider();
    setErreurs(nouvellesErreurs);
    if (Object.keys(nouvellesErreurs).length > 0) return;

    // Champ invisible anti-robot : aucune donnée n'est envoyée si un robot le remplit.
    if (siteWeb) {
      setEnvoye(true);
      return;
    }

    setEnvoiEnCours(true); const controleur = new AbortController(); const delaiMaximum = window.setTimeout(() => controleur.abort(), 20000);
    try {
      const reponse = await fetch("/api/contact", {
        method: "POST", signal: controleur.signal,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: nom.trim(),
          email: emailForm.trim(),
          message: message.trim(),
          site: siteWeb,
        }),
      });
      if (reponse.status === 429) {
        setErreurEnvoi(texte.limite);
        return;
      }
      if (!reponse.ok) throw new Error("Envoi indisponible.");
      setEnvoye(true);
    } catch {
      setErreurEnvoi(texte.echec);
    } finally { window.clearTimeout(delaiMaximum);
      setEnvoiEnCours(false);
    }
  }

  return (
    <section id="contact" data-scroll-reveal className="py-16 md:py-24" aria-labelledby="contact-titre">
      <Conteneur>
        <div className="mb-8 animate-fondu-vers-haut">
          <p className="mb-2 text-petit font-medium uppercase tracking-[0.16em] text-accent">{texte.tag}</p>
          <h2 id="contact-titre" className="text-titre-2 md:text-titre-2-md text-texte-principal">
            Contact
          </h2>
          <p className="mt-4 max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
            {texte.description}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-4 animate-fondu-vers-haut">
            <h3 className="mb-1 text-titre-3 text-texte-principal">{texte.contact}</h3>
            {emailAffiche && <LienCoordonnees icone={Mail} label={texte.email} valeur={emailAffiche} href={`mailto:${emailAffiche}`} />}
            {reseaux.map((lien) => {
              const plateforme = lien.plateforme.toLocaleLowerCase(langue === "en" ? "en" : "fr");
              const Icone = plateforme.includes("instagram") ? Instagram : plateforme.includes("linkedin") ? Linkedin : plateforme.includes("github") ? Github : Share2;
              return <LienCoordonnees key={lien.id} icone={Icone} label={lien.plateforme} valeur={lien.libelle} href={lien.url} externe />;
            })}
          </div>

          <div className="animate-fondu-vers-haut rounded-carte border border-gris-clair bg-white p-6 shadow-sm md:p-8">
            {envoye ? (
              <div className="flex items-start gap-3 rounded-carte bg-secondaire p-5 text-texte-principal" role="status">
                <CheckCircle2 className="mt-0.5 shrink-0 text-succes" size={22} aria-hidden="true" />
                <div>
                  <p className="font-medium">{texte.merci}</p>
                  <p className="mt-1 text-petit text-texte-secondaire">{texte.recu}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={gererEnvoi} noValidate className="flex flex-col gap-5">
                <h3 className="text-titre-3 text-texte-principal">{texte.envoyer}</h3>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-nom" className="text-corps text-texte-principal">{texte.nom}</label>
                  <input id="contact-nom" name="nom" type="text" autoComplete="name" maxLength={120} value={nom} onChange={(e) => setNom(e.target.value)} aria-invalid={Boolean(erreurs.nom)} aria-describedby={erreurs.nom ? "erreur-nom" : undefined} className={styleChamp} />
                  {erreurs.nom && <ErreurChamp id="erreur-nom" message={erreurs.nom} />}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-corps text-texte-principal">{texte.email}</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} value={emailForm} onChange={(e) => setEmailForm(e.target.value)} aria-invalid={Boolean(erreurs.email)} aria-describedby={erreurs.email ? "erreur-email" : undefined} className={styleChamp} />
                  {erreurs.email && <ErreurChamp id="erreur-email" message={erreurs.email} />}
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-corps text-texte-principal">{texte.message}</label>
                  <textarea id="contact-message" name="message" rows={5} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={Boolean(erreurs.message)} aria-describedby={erreurs.message ? "erreur-message" : undefined} className={`${styleChamp} h-auto min-h-32 py-3`} />
                  {erreurs.message && <ErreurChamp id="erreur-message" message={erreurs.message} />}
                </div>
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-site">{langue === "en" ? "Leave this field empty" : "Ne pas remplir ce champ"}</label>
                  <input id="contact-site" name="site" type="text" tabIndex={-1} autoComplete="off" value={siteWeb} onChange={(e) => setSiteWeb(e.target.value)} />
                </div>
                {erreurEnvoi && <p className="flex items-start gap-2 text-petit text-erreur" role="alert"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{erreurEnvoi}{emailAffiche && <> <a className="underline" href={`mailto:${emailAffiche}`}>{texte.emailLien}</a></>}</p>}
                <div>
                  <Bouton variante="principal" type="submit" disabled={envoiEnCours}>
                    <Send size={18} aria-hidden="true" />
                    {envoiEnCours ? texte.envoi : texte.envoyerAction}
                  </Bouton>
                </div>
                <p className="text-petit text-texte-secondaire">{texte.confidentialite}</p>
              </form>
            )}
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
