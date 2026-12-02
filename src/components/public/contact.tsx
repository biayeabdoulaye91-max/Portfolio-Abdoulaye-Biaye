"use client";

import { useState, type FormEvent } from "react";
import { Mail, MessageCircle, Instagram, Linkedin, Send, AlertCircle, type LucideIcon } from "lucide-react";
import { Conteneur } from "@/components/ui/conteneur";
import { Bouton } from "@/components/ui/bouton";

// Coordonnées (temporaire — lues depuis la base plus tard)
const email = "abdoulaye.biaye.ref@gmail.com";
const whatsappNumero = "+221 71 144 41 18";
const whatsappLien = "https://wa.me/221711444118";
const instagramLien = "https://www.instagram.com/abdoulaye_biaye07";
const linkedinLien = "https://www.linkedin.com/in/abdoulaye-biaye-98a898348/";

// Champ de formulaire selon les règles : 48px de haut, arrondi 12px, bordure gris moyen (REGLES_DESIGN.md §5)
const styleChamp =
  "h-12 w-full rounded-champ border border-gris-moyen bg-white px-4 text-corps text-texte-principal placeholder:text-gris-moyen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

// Message d'erreur : couleur erreur + icône (jamais la couleur seule, REGLES_DESIGN.md §5)
function ErreurChamp({ id, message }: { id: string; message: string }) {
  return (
    <p id={id} className="flex items-center gap-2 text-petit text-erreur" role="alert">
      <AlertCircle size={16} aria-hidden="true" />
      {message}
    </p>
  );
}

// Section Contact (REGLES_DESIGN.md §5, §7)
// Mobile : une seule colonne, coordonnées puis formulaire
// Ordinateur : deux colonnes, coordonnées à gauche, formulaire à droite
export function Contact() {
  const [nom, setNom] = useState("");
  const [emailForm, setEmailForm] = useState("");
  const [message, setMessage] = useState("");
  const [erreurs, setErreurs] = useState<{ nom?: string; email?: string; message?: string }>({});
  const [envoye, setEnvoye] = useState(false);
  const [envoi, setEnvoi] = useState(false);
  const [erreurEnvoi, setErreurEnvoi] = useState("");
  const [siteWeb, setSiteWeb] = useState("");

  // Validation côté formulaire : les trois champs sont obligatoires,
  // e-mail valide, message d'au moins 10 caractères
  function valider() {
    const nouvellesErreurs: typeof erreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Veuillez indiquer votre nom.";
    }

    if (!emailForm.trim()) {
      nouvellesErreurs.email = "Veuillez indiquer votre e-mail.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailForm.trim())) {
      nouvellesErreurs.email = "Veuillez indiquer un e-mail valide.";
    }

    if (!message.trim()) {
      nouvellesErreurs.message = "Veuillez écrire un message.";
    } else if (message.trim().length < 10) {
      nouvellesErreurs.message = "Votre message doit contenir au moins 10 caractères.";
    }

    return nouvellesErreurs;
  }

  async function gererEnvoi(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErreurEnvoi("");
    const nouvellesErreurs = valider();
    setErreurs(nouvellesErreurs);

    if (Object.keys(nouvellesErreurs).length > 0) {
      return;
    }

    setEnvoi(true);

    try {
      const reponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nom, email: emailForm, message, siteWeb }),
      });

      if (!reponse.ok) {
        if (reponse.status === 429) {
          setErreurEnvoi("Trop de tentatives. Réessayez dans quelques minutes.");
        } else if (reponse.status === 400) {
          setErreurEnvoi("Vérifiez les informations saisies, puis réessayez.");
        } else {
          setErreurEnvoi("Votre message n’a pas pu être envoyé. Réessayez plus tard.");
        }
        return;
      }

      setEnvoye(true);
    } catch {
      setErreurEnvoi("Votre message n’a pas pu être envoyé. Vérifiez votre connexion et réessayez.");
    } finally {
      setEnvoi(false);
    }
  }

  // Lien de coordonnées avec icône décorative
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
      <div className="flex items-center gap-3">
        <span
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-champ bg-secondaire text-accent"
          aria-hidden="true"
        >
          <Icone size={20} />
        </span>
        <div>
          <p className="text-petit text-texte-secondaire">{label}</p>
          <a
            href={href}
            className="text-corps text-accent underline transition-colors duration-200 hover:text-accent-survol"
            {...(externe ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {valeur}
          </a>
        </div>
      </div>
    );
  }

  return (
    <section
      id="contact"
      className="py-16 md:py-24"
      aria-labelledby="contact-titre"
    >
      <Conteneur>
        {/* Titre de section et phrase d'introduction */}
        <div className="mb-8 animate-fondu-vers-haut">
          <h2
            id="contact-titre"
            className="text-titre-2 md:text-titre-2-md text-texte-principal"
          >
            Contact
          </h2>
          <p className="mt-4 max-w-[65ch] text-corps md:text-corps-md text-texte-secondaire">
            Un projet, une question ? Écrivez-moi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Colonne gauche : coordonnées */}
          <div className="flex flex-col gap-6 animate-fondu-vers-haut">
            <LienCoordonnees
              icone={Mail}
              label="E-mail"
              valeur={email}
              href={`mailto:${email}`}
            />
            <LienCoordonnees
              icone={MessageCircle}
              label="WhatsApp"
              valeur={whatsappNumero}
              href={whatsappLien}
              externe
            />
            <LienCoordonnees
              icone={Instagram}
              label="Instagram"
              valeur="@abdoulaye_biaye07"
              href={instagramLien}
              externe
            />
            <LienCoordonnees
              icone={Linkedin}
              label="LinkedIn"
              valeur="Abdoulaye Biaye"
              href={linkedinLien}
              externe
            />
          </div>

          {/* Colonne droite : formulaire de contact */}
          <div className="animate-fondu-vers-haut">
            {envoye ? (
              // Message de succès temporaire
              <p
                className="rounded-carte bg-secondaire p-6 text-corps text-texte-principal"
                role="status"
              >
                Merci, votre message a bien été pris en compte.
              </p>
            ) : (
              <form onSubmit={gererEnvoi} noValidate className="flex flex-col gap-6">
                {/* Champ piège invisible pour écarter les robots simples. */}
                <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="contact-site-web">Ne pas remplir ce champ</label>
                  <input
                    id="contact-site-web"
                    name="siteWeb"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={siteWeb}
                    onChange={(e) => setSiteWeb(e.target.value)}
                  />
                </div>
                {/* Champ Nom */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-nom" className="text-corps text-texte-principal">
                    Nom
                  </label>
                  <input
                    id="contact-nom"
                    name="nom"
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    disabled={envoi}
                    aria-invalid={Boolean(erreurs.nom)}
                    aria-describedby={erreurs.nom ? "erreur-nom" : undefined}
                    className={styleChamp}
                  />
                  {erreurs.nom && <ErreurChamp id="erreur-nom" message={erreurs.nom} />}
                </div>

                {/* Champ E-mail */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-email" className="text-corps text-texte-principal">
                    E-mail
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={emailForm}
                    onChange={(e) => setEmailForm(e.target.value)}
                    disabled={envoi}
                    aria-invalid={Boolean(erreurs.email)}
                    aria-describedby={erreurs.email ? "erreur-email" : undefined}
                    className={styleChamp}
                  />
                  {erreurs.email && <ErreurChamp id="erreur-email" message={erreurs.email} />}
                </div>

                {/* Champ Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="contact-message" className="text-corps text-texte-principal">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    disabled={envoi}
                    aria-invalid={Boolean(erreurs.message)}
                    aria-describedby={erreurs.message ? "erreur-message" : undefined}
                    className={`${styleChamp} h-auto min-h-32 py-3`}
                  />
                  {erreurs.message && (
                    <ErreurChamp id="erreur-message" message={erreurs.message} />
                  )}
                </div>

                {/* Bouton d'envoi */}
                <div>
                  {erreurEnvoi && (
                    <p className="mb-4 flex items-center gap-2 text-petit text-erreur" role="alert">
                      <AlertCircle size={16} aria-hidden="true" />
                      {erreurEnvoi}
                    </p>
                  )}
                  <Bouton variante="principal" type="submit" disabled={envoi}>
                    <Send size={18} aria-hidden="true" />
                    {envoi ? "Envoi en cours…" : "Envoyer"}
                  </Bouton>
                </div>
              </form>
            )}
          </div>
        </div>
      </Conteneur>
    </section>
  );
}
