# JOURNAL DE PROMPTS : Abdoulaye Biaye – Portfolio

> Pour chaque étape importante : prompt initial, résultat obtenu, problème rencontré, prompt amélioré, résultat final, comment je l'ai vérifié.
> Livrable final : mes 10 meilleurs prompts et 5 échecs analysés.

**Outils :** Bolt (vibe coding, offre gratuite), Claude (IA de réflexion), GitHub, Vercel, Supabase.

---

## PARTIE A : Prompts marquants

### Prompt 1 : Initialiser le projet (Étape 4)
**Date :** 28/11/2026 · **Outil :** Bolt

**Prompt initial :**
```
Contexte : je démarre mon portfolio personnel. Nous sommes à l'Étape 4 (initialiser le projet). Le dépôt ne contient pour l'instant que mes deux fichiers de règles.

Règles à lire : lis d'abord REGLES_PROJET.md et REGLES_DESIGN.md en entier.

Objectif : initialise un projet Next.js (App Router) avec TypeScript, Tailwind CSS et shadcn/ui.

Contraintes :
- Configure les couleurs, la police (DM Sans), les tailles de texte et les points de rupture de Tailwind exactement comme dans REGLES_DESIGN.md.
- Utilise Lucide comme seule bibliothèque d'icônes.
- Écris les commentaires en français.

Critères d'acceptation :
- Le projet démarre sans erreur.
- Les couleurs et la police correspondent à mes règles.

Interdits :
- Ne crée aucune section ni aucune page (pas de hero, pas de navigation).
- N'ajoute aucune couleur ni police hors de mes règles.
- Ne modifie pas mes deux fichiers de règles.

Quand tu as fini, explique-moi ce que tu as changé et comment le tester.
```

**Résultat obtenu :** projet Next.js avec Tailwind et shadcn/ui, dossiers conformes à `REGLES_PROJET.md`, `.gitignore` qui protège les fichiers `.env`, page d'accueil minimale vide.

**Problème rencontré :** aucun problème de code. L'aperçu de Bolt était blanc, ce qui est normal puisque j'avais interdit de créer des pages.

**Vérification :** j'ai lu les fichiers sur GitHub.
- `tailwind.config.ts` : toutes les couleurs de ma palette, les tailles, les points de rupture (640, 768, 1024, 1280), les arrondis, les animations de 300 ms maximum.
- `layout.tsx` : DM Sans chargée avec les graisses 400, 500 et 700.
- `globals.css` : fonds clair et sombre, respect de « réduire les animations ».
- `page.tsx` : page minimale vide.

**Verdict :** réussi du premier coup, grâce à des règles claires et à l'interdit explicite de créer des pages.

### Prompt 2 : Structure et composants de base (Étape 5)
**Date :** 29/11/2026 · **Outil :** Bolt · **Méthode :** CREATE (Character, Request, Examples, Adjustments, Type of output, Extras)

**Prompt initial :**
```
CHARACTER
Tu es un développeur front-end senior, spécialisé en Next.js, Tailwind CSS et shadcn/ui, très rigoureux sur l'accessibilité.

REQUEST
Contexte : portfolio d'Abdoulaye Biaye, Étape 5 (structure et composants de base). L'Étape 4 est faite.
Lis d'abord REGLES_PROJET.md et REGLES_DESIGN.md en entier.
Objectif : crée uniquement la mise en page globale et les composants de base : barre de navigation fixe, pied de page, conteneur, boutons (principal, secondaire, texte) et carte de projet.

EXAMPLES
Exemple du bouton principal : forme en pilule, hauteur 48 px, fond accent, texte blanc, couleur de survol accent-survol, couleur de clic accent-clic, désactivé en gris.

ADJUSTMENTS
- Utilise uniquement les couleurs, tailles, arrondis et animations déjà définis dans tailwind.config.ts. Aucune couleur écrite en dur.
- Mobile d'abord, puis tablette et ordinateur. Menu burger sur mobile.
- Focus visible au clavier (contour de 2 px) et textes alternatifs sur les images.
- Pour le logo, mets un emplacement provisoire avec le texte « AB ».

TYPE OF OUTPUT
- Composants dans src/components/public et src/components/ui.
- Affiche-les dans src/app/page.tsx avec un contenu fictif temporaire (clairement marqué « temporaire »), seulement pour que je puisse les vérifier.

EXTRAS
- Critères d'acceptation : les composants respectent mes règles sur mobile et sur ordinateur, sans erreur.
- Interdits : ne crée aucune section réelle (pas de hero, pas de À propos), n'ajoute aucune couleur ni police hors règles, ne modifie pas mes fichiers de règles.
- Quand tu as fini, explique-moi ce que tu as changé et comment le tester.
```

**Résultat obtenu :** barre de navigation fixe (logo « AB », liens Projets / À propos / Contact, menu burger sur mobile), pied de page sombre, boutons principal / secondaire / texte / désactivé, cartes de projet avec image 16:9, le tout sur une page de vérification marquée « TEMPORAIRE ».

**Problèmes rencontrés :**
- Bolt a mentionné une recherche d'images sur une banque d'images (Pexels), ce que mes règles interdisent. Après vérification de l'aperçu, aucune photo de banque d'images n'a été utilisée : les cartes affichent « Capture du projet (à venir) ».
- Le fond de la barre du haut est un peu transparent sur mobile : le titre passe en transparence derrière. Défaut mineur, à corriger plus tard.

**Vérification :**
- Aperçu sur ordinateur et sur mobile : cartes en 3 colonnes puis en 1 colonne, menu burger, barre fixe, pied de page.
- Dernier commit sur GitHub : seuls `src` et `tailwind.config.ts` ont changé. Dans `tailwind.config.ts`, Bolt a ajouté deux gris (`#E5E7EB`, `#6B7280`), cités dans `REGLES_DESIGN.md` §5 (bouton désactivé et bordure de champ), et des ombres de carte basées sur la couleur principale. Aucune couleur ni police hors règles.

**Verdict :** réussi. À améliorer : ajouter les deux gris à la palette de `REGLES_DESIGN.md` §2, pour que les règles restent complètes.

### Prompt 3 : Section Hero (Étape 6, section 1 sur 6)
**Date :** 29/11/2026 · **Outil :** Bolt · **Méthode :** CREATE

**Prompt initial :**
```
CHARACTER
Tu es un développeur front-end senior, spécialisé en Next.js, Tailwind CSS et shadcn/ui, très rigoureux sur l'accessibilité.

REQUEST
Contexte : portfolio d'Abdoulaye Biaye, Étape 6, section 1 sur 6 : le Hero. Les composants de base (Étape 5) existent déjà.
Lis d'abord REGLES_PROJET.md et REGLES_DESIGN.md en entier.
Objectif : crée uniquement la section Hero et affiche-la en premier dans src/app/page.tsx, sous la barre de navigation.

EXAMPLES
Contenu du Hero :
- Titre (h1) : « Abdoulaye Biaye »
- Titre professionnel : « Community Manager & Chef de projet digital »
- Accroche : « Je mets la gestion de projet, le design et les réseaux sociaux au service de votre marque. »
- Deux boutons : « Voir mes projets » (bouton principal, lien vers #projets) et « Me contacter » (bouton secondaire, lien vers #contact).
- Photo : emplacement provisoire rond avec le texte « Photo à venir ». La vraie photo viendra plus tard depuis l'admin.

ADJUSTMENTS
- Réutilise les composants existants (boutons, conteneur). Aucune couleur écrite en dur.
- Mobile d'abord : une seule colonne avec la photo au-dessus du texte. Sur ordinateur : deux colonnes, texte à gauche et photo à droite.
- Apparition douce de 300 ms maximum, désactivée si « réduire les animations » est activé.
- Texte alternatif sur la photo, focus visible sur les boutons.
- Retire la page de vérification temporaire des composants, pour que le Hero soit le premier contenu.

TYPE OF OUTPUT
- Un composant dans src/components/public (par exemple hero.tsx), utilisé dans src/app/page.tsx.

EXTRAS
- Critères d'acceptation : le Hero respecte mes règles sur mobile et sur ordinateur, sans erreur.
- Interdits : ne crée aucune autre section (À propos, Compétences, etc.), n'ajoute aucune couleur ni police hors règles, ne modifie pas mes fichiers de règles, n'utilise aucune photo de banque d'images.
- Quand tu as fini, explique-moi ce que tu as changé et comment le tester.
```

**Résultat obtenu :** Hero avec le titre professionnel, mon nom, l'accroche, les deux boutons (principal et secondaire) et une photo provisoire ronde « Photo à venir ». Deux colonnes sur ordinateur, une colonne sur mobile avec la photo au-dessus.

**Problème rencontré :** le titre professionnel du Hero (« Community Manager & Chef de projet digital ») n'est plus cohérent avec ma présentation (« social media manager »). À corriger.

**Vérification :** aperçu sur ordinateur et sur mobile, navigation fixe, couleurs et police DM Sans conformes, aucune photo de banque d'images.

**Verdict :** réussi du premier coup. À faire : harmoniser le titre professionnel.

### Prompt 4 : Section À propos (Étape 6, section 2 sur 6)
**Date :** 29/11/2026 · **Outil :** Bolt · **Méthode :** CREATE

**Prompt initial (version 1, abandonnée avant l'envoi) :** les textes étaient rédigés à partir de mon profil : « chef de projet digital » et « piloté en Scrum le projet Welcome avec une équipe de 5 ».

**Problème rencontré :** en relisant les textes avant de les envoyer, j'ai constaté qu'ils ne correspondaient pas à mon rôle réel. Je me présente comme social media manager, et j'ai **participé** au projet Welcome, je ne l'ai pas piloté.

**Prompt amélioré (envoyé) :**
```
CHARACTER
Tu es un développeur front-end senior, spécialisé en Next.js, Tailwind CSS et shadcn/ui, très rigoureux sur l'accessibilité.

REQUEST
Contexte : portfolio d'Abdoulaye Biaye, Étape 6, section 2 sur 6 : À propos. Le Hero existe déjà.
Lis d'abord REGLES_PROJET.md et REGLES_DESIGN.md en entier.
Objectif : crée uniquement la section À propos et affiche-la dans src/app/page.tsx, juste après le Hero, avec l'identifiant #a-propos pour que le lien « À propos » de la navigation y mène.

EXAMPLES
Contenu de la section :
- Titre de section (h2) : « À propos »
- Bloc « Présentation » : « Je suis Abdoulaye Biaye, social media manager à Dakar. Titulaire d'un certificat de spécialisation en Référent Digital (Orange Digital Center), j'associe gestion de projet en méthode Scrum, design graphique et UI/UX. »
- Bloc « Parcours » : « J'ai participé au projet « Welcome » pour les JOJ Dakar 2026 : branding complet, fiche de pose, facture proforma, application Dakar Connect et site web responsive. J'ai aussi participé à un site web pour notre entreprise, la marque Jambar Tech. »
- Bloc « Centres d'intérêt » : trois pastilles : « Création de contenu », « Design », « Photographie ».

ADJUSTMENTS
- Réutilise le conteneur et le style des pastilles déjà créés pour les cartes de projet. Aucune couleur écrite en dur.
- Mobile d'abord : une seule colonne. Sur ordinateur : deux colonnes, Présentation et Parcours à gauche, Centres d'intérêt à droite.
- Paragraphes de 4 lignes maximum, ligne de 65 caractères maximum.
- Espace entre sections : 64 px sur mobile, 96 px sur ordinateur.
- Apparition douce de 300 ms maximum, désactivée si « réduire les animations » est activé.

TYPE OF OUTPUT
- Un composant dans src/components/public (par exemple a-propos.tsx), utilisé dans src/app/page.tsx. Les textes sont écrits dans le composant pour l'instant : ils seront branchés sur la base de données plus tard.

EXTRAS
- Critères d'acceptation : la section respecte mes règles sur mobile et sur ordinateur, sans erreur.
- Interdits : ne crée aucune autre section, ne modifie pas le Hero ni mes fichiers de règles, n'ajoute aucune couleur ni police hors règles, n'utilise aucune photo de banque d'images.
- Quand tu as fini, explique-moi ce que tu as changé et comment le tester.
```

**Résultat final :** section À propos (version 5 de Bolt) : titre h2, blocs Présentation et Parcours avec mes textes exacts, centres d'intérêt en pastilles du même style que les technologies des cartes, espacement de 64 px sur mobile et 96 px sur ordinateur, lien « À propos » de la navigation qui mène à la section.

**Vérification :** aperçu sur ordinateur et sur mobile, test du lien de navigation, dernier commit sur GitHub pour contrôler que `tailwind.config.ts` ne reçoit aucune couleur hors palette.

**Leçon :** valider **le contenu** (mon rôle exact, les faits) avant d'écrire le prompt. Un prompt précis avec un contenu faux produit un résultat propre mais faux.

---

## PARTIE B : Échecs et difficultés analysés (objectif : 5)

### Échec 1 : Claude Code impossible avec un compte gratuit
- **Situation :** j'avais choisi Claude Code comme outil de vibe coding.
- **Problème :** il demande un abonnement payant ou un compte Console. Mon compte est gratuit.
- **Diagnostic :** je n'avais pas vérifié les offres gratuites avant de choisir, alors que le sujet le demande.
- **Solution :** comparaison des offres gratuites de Lovable (5 crédits par jour), Cursor, Replit et Bolt (1 million de jetons par mois). Choix de **Bolt**.
- **Leçon :** vérifier les limites de l'offre gratuite avant de choisir un outil.

### Échec 2 : noms de fichiers incorrects à l'envoi sur GitHub
- **Situation :** à l'envoi de `REGLES_DESIGN.md` et `REGLES_PROJET.md`, GitHub affichait des noms avec accents et un double « .md » (`REGLES_PROJET.md.md`).
- **Problème :** en renommant sur Windows, l'extension est cachée, donc taper « .md » l'ajoute une seconde fois.
- **Diagnostic :** les vrais noms étaient corrects dans mon dossier. L'affichage accentué venait de la **traduction automatique du navigateur**.
- **Solution :** vérifier les noms réels dans l'historique des commits et désactiver la traduction du site.
- **Leçon :** vérifier les noms de fichiers avant de valider, et se méfier de la traduction automatique sur GitHub.

### Échec 3 : règle « commits en français » impossible avec Bolt
- **Situation :** `REGLES_PROJET.md` demandait des messages de commit en français.
- **Problème :** Bolt crée ses commits automatiquement, en anglais (« update from bolt agent »). La documentation ne propose pas de choisir le message.
- **Diagnostic :** j'avais écrit une règle sans vérifier ce que l'outil permet.
- **Solution :** règle corrigée. Les commits automatiques de Bolt restent en anglais, mes propres commits sur GitHub sont en français.
- **Leçon :** écrire des règles réalisables avec l'outil choisi.

### Échec 4 : ligne mélangée en modifiant un fichier sur GitHub
- **Situation :** en modifiant la ligne sur les commits dans `REGLES_PROJET.md`, un morceau de l'ancienne ligne est resté devant la nouvelle.
- **Problème :** `**Commentaires et messages de commit :-` apparaissait devant le nouveau texte.
- **Diagnostic :** j'avais remplacé une partie de la ligne au lieu de la ligne entière.
- **Solution :** deuxième commit qui supprime toute la ligne et la remplace (« Règles : correction de la ligne sur les commits »).
- **Leçon :** sélectionner toute la ligne avant de la remplacer, puis relire le fichier après le commit.

### Échec 5 : risque d'un essai payant sur Vercel
- **Situation :** à l'inscription sur Vercel, l'option cochée par défaut était « projets commerciaux », qui lance un essai du forfait Pro.
- **Problème :** mon portfolio est un projet personnel.
- **Diagnostic :** j'ai lu le message sous la case avant de continuer.
- **Solution :** choisir « projets personnels » (plan Hobby, gratuit).
- **Leçon :** lire les cases cochées par défaut avant de valider.

### Difficulté 6 : limite journalière de jetons de Bolt
- **Situation :** après quatre prompts dans la même journée (initialisation, composants, Hero, À propos), Bolt affiche « 39K jetons journaliers restants ».
- **Problème :** l'offre gratuite est limitée à 300 000 jetons par jour et 1 million par mois. Un prompt de section en consomme beaucoup.
- **Diagnostic :** un prompt envoyé avec trop peu de jetons risque de s'arrêter au milieu du travail.
- **Solution :** ne pas envoyer de prompt de section avec un quota presque vide, préparer les contenus et les prompts à l'avance, et reprendre le lendemain.
- **Leçon :** planifier les prompts selon le quota, et continuer à avancer sur les livrables qui n'utilisent pas de jetons (cadrage, journal, textes).

---

## PARTIE C : Schéma de la base de données
*À documenter à l'Étape 8 (tables : profil, competences, projets, experiences, liens_sociaux, messages, apparence, seo).*
