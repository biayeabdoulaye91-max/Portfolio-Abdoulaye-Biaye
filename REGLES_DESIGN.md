# REGLES_DESIGN.md

> **Instruction pour l'IA :** lis ce fichier en entier avant de produire la moindre interface. Chaque règle ci-dessous est obligatoire. En cas de doute, respecte ce fichier plutôt que d'improviser.

## 1. Identité et ambiance
- **Nom du portfolio :** Abdoulaye Biaye – Portfolio
- **Public visé :** recruteurs (public principal) et clients freelance (public secondaire)
- **3 mots qui décrivent l'ambiance :** moderne, chaleureux, sobre
- **Inspirations (3 sites que j'aime et pourquoi) :**
  - Katie Barber Marketing : j'aime son hero
  - Mark Baroth : j'aime ses projets présentés en cartes
  - Nisreen Galloway : j'aime son titre professionnel
- **Ce que je ne veux surtout pas :** un site trop chargé, de longs paragraphes, des animations trop fortes et trop lentes, des polices fantaisistes
- **Logo :** monogramme « AB » (A blanc, B bleu ciel, sur fond noir). Les couleurs du site en sont dérivées.

## 2. Couleurs (codes hexadécimaux)

| Rôle | Code |
|---|---|
| Couleur principale | `#0B0F14` (noir doux, celui du logo) |
| Couleur secondaire (fonds de cartes, zones douces) | `#E6F1FC` |
| Accent du logo (décor, fonds sombres) | `#42A9F5` |
| Couleur d'accent (boutons, liens sur fond clair) | `#0B6CC4` |
| Accent au survol / au clic | `#0A5BA8` / `#084B8A` |
| Fond clair | `#F7F9FC` |
| Fond sombre | `#0B0F14` |
| Texte principal (fond clair) | `#0B0F14` |
| Texte secondaire (fond clair) | `#4B5563` |
| Texte sur fond sombre | `#F3F4F6` |
| Succès | `#15803D` |
| Erreur | `#B91C1C` |
| Avertissement | `#A16207` |
| Gris clair (bouton désactivé) | `#E5E7EB` |
| Gris moyen (bordure de champ, texte désactivé) | `#6B7280` |

- **Mode sombre :** fond `#0B0F14`, texte `#F3F4F6`, accent `#42A9F5`.
- **Règle de contraste :** le texte doit rester lisible sur chaque fond. Le bleu ciel `#42A9F5` n'est jamais utilisé pour du texte ou un bouton sur fond clair.

## 3. Typographie
- **Police des titres :** DM Sans
- **Police du texte :** DM Sans
- **Tailles (mobile / ordinateur) :**
  - Titre 1 : 40 px / 56 px
  - Titre 2 : 28 px / 36 px
  - Titre 3 : 20 px / 24 px
  - Texte : 16 px / 18 px
  - Petit texte : 14 px / 14 px
- **Graisses autorisées :** 400 (normal), 500 (medium), 700 (gras). Titres en 700, texte en 400.
- **Hauteur de ligne :** 1,2 pour les titres, 1,6 pour le texte
- **Longueur maximale d'une ligne de texte :** environ 65 caractères

## 4. Espacements et grille
- **Unité d'espacement de base :** 8 px (tous les espaces sont des multiples de 8)
- **Largeur maximale du contenu :** 1200 px, centré
- **Marges sur les côtés :** 16 px (mobile), 24 px (tablette), 32 px (ordinateur)
- **Espace entre sections :** 64 px (mobile), 96 px (ordinateur)
- **Grille :** 4 colonnes sur mobile (1 carte de projet par ligne), 8 sur tablette (2 cartes), 12 sur ordinateur (3 cartes)
- **Points de rupture réactifs :** 640 px, 768 px, 1024 px, 1280 px

## 5. Composants
- **Boutons :** forme en pilule (très arrondie), hauteur 48 px
  - Principal : fond `#0B6CC4`, texte blanc. Survol `#0A5BA8`, clic `#084B8A`. Désactivé : fond `#E5E7EB`, texte `#6B7280`
  - Secondaire : fond transparent, bordure 2 px `#0B0F14`, texte `#0B0F14`. Survol : fond `#E6F1FC`
  - Texte : lien souligné en `#0B6CC4`
- **Cartes de projet :** fond blanc, bords arrondis de 16 px, ombre légère. Structure : image en haut (16:9), titre, description courte (2 lignes maximum), technologies, liens démo et code. Au survol, l'ombre devient un peu plus marquée (200 ms).
- **Formulaires :** champs de 48 px de haut, bords arrondis de 12 px, bordure `#6B7280`. Étiquette toujours au-dessus du champ. Erreur : message clair sous le champ en `#B91C1C`, avec une icône (jamais la couleur seule).
- **Navigation :** barre fixe en haut, logo à gauche, liens à droite. Sur mobile : bouton menu (burger) qui ouvre un panneau simple. Focus clavier : contour de 2 px en `#0B6CC4`.
- **Pied de page :** fond `#0B0F14`, texte `#F3F4F6`. Contenu : logo, liens de navigation, réseaux sociaux, mention © avec l'année.

## 6. Images et icônes
- **Style des images :** uniquement de vraies photos et captures d'écran, jamais de banque d'images générique. Photo de profil cadrée à partir des épaules, avec bords arrondis. Captures nettes, jamais étirées ni déformées.
- **Rapport largeur/hauteur des images de projet :** 16:9
- **Bibliothèque d'icônes unique :** Lucide
- **Textes alternatifs obligatoires** sur chaque image (ils décrivent l'image).

## 7. Animations et interactions
- **Animations autorisées :** apparition douce des sections (léger fondu avec petit déplacement vers le haut), survol des boutons et des cartes, ouverture du menu mobile
- **Durée maximale :** 300 ms
- **Interdits :** rebonds, rotations, clignotements, animations en boucle, animation qui retarde l'accès au contenu
- **Préférence « réduire les animations » :** si elle est activée par le visiteur, toutes les animations sont supprimées.

## 8. Accessibilité et performance
- **Contraste minimal :** 4,5:1 pour le texte normal, 3:1 pour les grands titres et les éléments d'interface (boutons, bordures de champs)
- **Navigation au clavier et focus visible :** tout élément cliquable est atteignable avec la touche Tab dans un ordre logique, et le focus est toujours visible.
- **Poids maximal d'une image :** 300 Ko (WebP ou JPG optimisé)
- **Score Lighthouse minimal visé :** accessibilité 90 ou plus, bonnes pratiques 90 ou plus, performance 85 ou plus, SEO 90 ou plus

## 9. Ton éditorial
- **Langue(s) du site :** français (version anglaise en bonus, plus tard)
- **Ton des textes :** professionnel mais chaleureux. Phrases courtes et simples, style direct et positif, sans jargon inutile. Blocs de texte de 3 à 4 lignes maximum.
- **Personne utilisée :** « je »

## 10. Interdits
L'IA n'a **PAS** le droit de :
1. Ajouter une couleur hors de la palette de la Section 2
2. Utiliser une autre police que DM Sans, ou une graisse autre que 400, 500 et 700
3. Utiliser une autre bibliothèque d'icônes que Lucide
4. Créer un composant sans respecter les règles des Sections 4 et 5
5. Ajouter une animation hors de la liste autorisée, dépasser 300 ms, ou ignorer la préférence « réduire les animations »
6. Écrire des paragraphes de plus de 4 lignes, ou changer le ton et la personne (« je »)
7. Mettre une image sans texte alternatif, de plus de 300 Ko, ou issue d'une banque d'images
8. Supprimer ou masquer le focus visible au clavier
9. Inventer du contenu (projets, chiffres, expériences, témoignages) : seuls mes vrais contenus sont autorisés, et les faux textes ne sont que temporaires
10. Modifier un autre module, ou ce fichier, sans que je le demande
