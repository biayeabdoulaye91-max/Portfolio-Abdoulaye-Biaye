# REGLES_PROJET.md

> **Instruction pour l'IA :** lis ce fichier et `REGLES_DESIGN.md` en entier avant chaque tâche. Chaque règle est obligatoire. Une tâche à la fois : ne fais que ce qui est demandé.

## 1. Projet et outil
- **Projet :** portfolio personnel « Abdoulaye Biaye – Portfolio », en ligne sur Vercel, avec un espace admin privé (`/admin`) qui permet de modifier tout le contenu sans toucher au code.
- **Outil de vibe coding :** Bolt (offre gratuite). Un seul outil est utilisé pour tout le projet.
- **Si une partie de la stack ne fonctionne pas dans Bolt** (par exemple Next.js), je ne change rien sans me prévenir : je choisis moi-même une stack alternative et je la justifie par écrit.

## 2. Stack technique
- **Framework :** Next.js (App Router) + TypeScript
- **Style :** Tailwind CSS, configuré exactement comme dans `REGLES_DESIGN.md`
- **Composants :** shadcn/ui
- **Icônes :** Lucide (une seule bibliothèque)
- **Police :** DM Sans
- **Base de données :** Supabase (PostgreSQL)
- **Authentification :** Supabase Auth (un seul compte administrateur)
- **Stockage des fichiers :** Supabase Storage (photos, images de projets, CV en PDF)
- **Versionnement :** Git + GitHub
- **Hébergement :** Vercel (déploiement automatique depuis GitHub)

## 3. Structure des dossiers
```
/
├── src/
│   ├── app/                  # pages
│   │   ├── (public)/         # pages publiques
│   │   │   └── projets/[slug]/   # page de détail d'un projet
│   │   ├── admin/            # espace admin (protégé)
│   │   │   └── login/        # page de connexion
│   │   └── not-found.tsx     # page 404 personnalisée
│   ├── components/
│   │   ├── ui/               # composants shadcn/ui
│   │   ├── public/           # composants du site public
│   │   └── admin/            # composants de l'espace admin
│   └── lib/
│       ├── supabase/         # connexion à Supabase (client et serveur)
│       └── validation/       # règles de validation des formulaires
├── supabase/                 # schéma de la base de données (SQL)
├── REGLES_DESIGN.md
├── REGLES_PROJET.md
├── README.md
└── JOURNAL_PROMPTS.md
```

## 4. Conventions de code
- **Fichiers :** minuscules avec tirets (`carte-projet.tsx`)
- **Composants :** `PascalCase` (`CarteProjet`)
- **Variables et fonctions :** `camelCase`
- **Tables et colonnes de la base :** en français, minuscules avec tirets bas (`projets`, `liens_sociaux`)
- **Commentaires et messages de commit :- **Commentaires :** en français, courts et clairs. **Messages de commit :** clairs. Bolt crée ses commits automatiquement (en anglais, non modifiables) ; mes propres commits, faits sur GitHub, sont en français.
- Un commit après chaque étape validée

## 5. Règles de sécurité
- **Aucun secret dans le code ni dans un prompt** (mots de passe, clés d'API). Tout passe par les variables d'environnement : `.env.local` en local (ignoré par Git), puis les réglages de Vercel.
- Seules les clés **publiques** de Supabase (`NEXT_PUBLIC_SUPABASE_URL` et la clé publique) peuvent être utilisées côté navigateur. La clé secrète (« service role ») n'est **jamais** exposée côté navigateur.
- Toutes les routes `/admin` sont protégées : sans connexion, on est redirigé vers `/admin/login`.
- Un seul compte administrateur existe. Les inscriptions publiques sont désactivées.
- Les règles de sécurité par ligne (**RLS**) sont activées sur toutes les tables : le public lit uniquement le contenu publié, seul l'administrateur écrit.
- Les champs obligatoires sont validés **côté formulaire et côté serveur**.
- Images envoyées : JPG, PNG ou WebP uniquement, 300 Ko maximum. CV : PDF uniquement.
- Le formulaire de contact est protégé contre le spam.
- Les messages d'erreur n'exposent aucune information technique sensible.

## 6. Règles de gestion du contenu
- Seul l'administrateur connecté peut créer, modifier ou supprimer du contenu.
- Le public peut lire uniquement ce qui est publié.
- Un projet masqué n'apparaît jamais sur le site public.
- Toute suppression demande une confirmation.
- Si un contenu est visible sur le site, il doit pouvoir être changé depuis l'admin, sans modifier une seule ligne de code.
- Tables prévues : `profil`, `competences`, `projets`, `experiences`, `liens_sociaux`, `messages`, `apparence`, `seo`.

## 7. Interdits
L'IA n'a **PAS** le droit de :
1. Modifier un autre module que celui demandé
2. Supprimer quoi que ce soit sans confirmation
3. Mettre un secret (mot de passe, clé) dans le code ou dans un prompt
4. Changer la stack ou ajouter une bibliothèque sans me le demander
5. Ignorer `REGLES_DESIGN.md` (couleur, police ou composant hors règles)
6. Inventer du contenu : seuls mes vrais contenus sont autorisés, et les faux textes ne sont que temporaires

## 8. Fin de chaque tâche
À la fin de chaque tâche, l'IA m'explique :
- ce qu'elle a changé,
- comment je peux le tester,
- ce que je dois vérifier avant de faire un commit.
