# À l'ombre des vivants — Design System

Premier trimestre 2026 · v1.0

Design system de la compagnie de théâtre **À l'ombre des vivants** — basée à Bagnolet (93), création 2026 : *The Beatification of Area Boy*, opéra urbain d'après Wole Soyinka.

Ce design system est une recréation / extension Claude Design de la **source de vérité** — le repo GitHub [`riyot/design`](https://github.com/riyot/design) (dossier `design-system/`). Les fichiers originaux sont conservés dans [`source/`](./source/) pour référence.

---

## Les 4 principes de marque

Toute décision visuelle se valide contre ces 4 principes. En cas de doute, on revient à eux — **dans l'ordre**.

1. **Éditorial.** Le théâtre, c'est du texte et du corps. Le design met le texte en valeur sans le décorer. Typographie de qualité, hiérarchie claire, justification et interlignage soignés. Si une décoration n'aide pas la lecture, elle disparaît.
2. **Brut.** Pas d'effet pour l'effet. Pas de dégradés, pas d'ombres portées, pas d'animations décoratives. Traits fins, angles droits, noir et blanc par défaut. L'aspect « atelier » plutôt que « studio de com ».
3. **Vivant.** Un point vert qui pulse, un titre qui défile, une carte qu'on peut cliquer. Le design a des signes de vie discrets qui rappellent que la compagnie existe, travaille, répond. Jamais d'animation gratuite ; toujours motivée par le sens.
4. **Populaire.** Le théâtre n'est pas réservé à une élite. Textes accessibles, navigation claire, contrastes élevés, tailles généreuses. On ne fait pas du design pour designers.

---

## Sources

- **Repo GitHub** : `riyot/design` — branche `main`, dossier `design-system/`.

---

## Index du dossier

| Fichier / dossier | Contenu |
|---|---|
| `README.md` | Ce fichier — contexte, principes, content + visual foundations, iconography. |
| `SKILL.md` | Skill déclarée pour Claude Code / agents IA. |
| `colors_and_type.css` | Tokens CSS (couleurs, typo, espacements, radii, motion). À importer directement. |
| `fonts/` | Oswald + Cabin (variable + statiques). |
| `assets/` | Icônes SVG, placeholders images. |
| `preview/` | Cartes HTML (17) pour l'onglet Design System. |
| `ui_kits/website/` | Recréation React du site — Home / Spectacle / Contact cliquables. |
| `source/` | Copie intégrale du repo `riyot/design` (source de vérité). |
- **Composants de référence** : `source/03-components/index.html` (bibliothèque complète).
- **Templates papier** : `source/05-papier/` (dossier artistique A4, programme A5).
- **Templates social** : `source/06-social/` (posts carrés, stories 9:16).
- **Exemples live** : `source/07-exemples/` (page contact, page spectacle).
- **Compte Instagram** : [@a_lombre_des_vivants](https://www.instagram.com/a_lombre_des_vivants/).
- **Contact** : cieaodv@gmail.com · 105 rue Jules Ferry, 93170 Bagnolet.

---

## Manifeste du dossier (index)

| Fichier | Contenu |
|---|---|
| `README.md` | Ce fichier. Principes, fondations, iconographie. |
| `SKILL.md` | Skill Agent compatible Claude Code. |
| `colors_and_type.css` | Variables CSS + classes sémantiques (`.h1`, `.body`, `.label`, etc.). |
| `tokens.css` | Tokens originaux (préfixe `--adv-*`). |
| `tokens.json` | Tokens au format W3C Design Tokens. |
| `fonts/` | Les fonts sont servies via Google Fonts CDN (Oswald + Cabin). Pas de fichier local. |
| `assets/` | Icônes SVG inline (copiées depuis `source/03-components`). |
| `preview/` | Cartes HTML pour l'onglet Design System. |
| `ui_kits/website/` | UI kit du site web de la compagnie — écrans interactifs. |
| `source/` | Copie intégrale du repo `riyot/design` (réference, ne pas éditer). |

---

## Content fundamentals — Ton de voix

La voix est **intellectuelle et accessible**. Elle n'a peur ni des mots savants, ni de l'argot. Elle invite ; elle ne vend pas.

### Règles de ton

- **« Nous » collectif, jamais « je ».** La compagnie parle d'une voix chorale.
- **« Vous » quand on s'adresse au public.** Jamais de « tu », jamais de « on » familier.
- **Affirmer, pas promettre.** On décrit ce qui est fait, pas ce qui épatera. Pas de « révolutionnaire », « unique », « incontournable ».
- **Casing éditorial.** Titres d'œuvres : première lettre en majuscule, reste en minuscules (*The Beatification of Area Boy*). Les CAPITALES sont **une décision graphique**, appliquées via CSS `text-transform: uppercase` — jamais tapées en dur.
- **Aucun emoji** dans le corps d'un texte. Les seules « icônes typographiques » tolérées sont le point vert pulsant `●`, la flèche `↗` sur les liens sortants, et les guillemets français `«  »`.
- **Orthotypographie française stricte.**
  - Guillemets « français » avec espace insécable — jamais `"guillemets droits"`.
  - Espace insécable avant `;`, `:`, `?`, `!`.
  - Apostrophe typographique `’` et non droite `'`.
  - Tiret long `—` pour les incises.
  - Points de suspension `…` en un seul caractère.
- **Dates en toutes lettres.** « 5, 6 & 7 mai 2026 » — jamais `05/05/2026`, jamais `mai 5`.
- **Numéros de département.** On écrit « L'Atelier du plateau (75) », « Lilas en Scène (93) ». Le département est un marqueur sociologique assumé.

### Exemples concrets — on dit / on ne dit pas

**✅ On dit :**
> « Nous écrivons pour habiter la langue, pas pour la figer. »
> « Notre dernière création brise les frontières entre la scène et la rue. »
> « Première traduction et mise en scène en français de l'œuvre de Wole Soyinka. »
> « Un acte de résistance culturelle. »

**❌ On ne dit pas :**
> « Une expérience théâtrale révolutionnaire et innovante. »
> « Un spectacle pour toute la famille qui ravira petits et grands. »
> « Découvrez notre univers unique ! »
> « Réservez vite, places limitées. »

### Vocabulaire signature

Mots et formules propres au ton de la compagnie : *opéra urbain, dramaturgie, oralité, tribulations, résistance culturelle, imperméabilité institutionnelle, quartiers populaires, faire résonner, entrelacs, Prix Nobel, argot du 93, pidgin, Yoruba*.

---

## Visual foundations

### Couleurs

**Noir et blanc d'abord.** L'ensemble de l'identité vit sur `--adv-ink` (#0a0a0a) et `--adv-paper` (#ffffff). 11 neutres pour la hiérarchie. **Zéro couleur de marque colorée** — les couleurs sémantiques (success, warning, error, info) sont réservées aux signaux fonctionnels, jamais à la décoration ni au branding.

- **Ink** `#0a0a0a` — texte primaire, CTA primaire, bordures fortes.
- **Paper** `#ffffff` — fond par défaut, texte sur ink.
- **Neutrals 50-950** — bordures (100-300), textes secondaires (500-600), inversés (800-950).
- **Vert success** `#22c55e` — **uniquement** le point « Disponible » qui pulse et les validations de formulaire. Pas de bouton vert, pas de fond vert.

### Typographie

- **Oswald** (display, titres) — condensée, verticale, **toujours en capitales**, toujours en CSS `text-transform: uppercase`. Graisses 500 / 600 / 700.
- **Cabin** (body, UI) — humaine, lisible, ronde juste ce qu'il faut. Graisses 400 / 500 / 600. Italique possible pour les sous-titres descriptifs (« *Opéra urbain d'après Wole Soyinka* »).
- **JetBrains Mono** (mono) — uniquement pour bloc de code dans la documentation.

Pas de troisième famille. Pas de Montserrat, pas d'Inter, pas de serif.

### Espacements

Échelle en multiples de 4 px (`--space-1` = 4 px → `--space-48` = 192 px). Toute marge, tout padding **doit** être un token. Les marges sont généreuses ; la compagnie assume les respirations larges (souvent 96–128 px de section à section).

### Backgrounds et imagery

- **Fond par défaut : blanc papier.** Pas de fond coloré, pas de fond texturé.
- **Alternative : fond noir encre**, pour sections citation ou stories Instagram immersives.
- **Imagery : photo documentaire**, souvent noir & blanc ou désaturée. Pas de stock photo lissée. Aspect ratio préféré : 3:4 (carte spectacle), 16:9 (vidéo / carte géo), 1:1 (Instagram feed), 9:16 (story).
- **Les cartes géographiques sont en niveaux de gris** via `filter: grayscale(100%) contrast(1.1)` sur OpenStreetMap. **Jamais Google Maps** (RGPD + esthétique).
- Pas d'illustrations vectorielles décoratives. Pas de pattern répété. Pas de gradients.

### Animation et mouvement

« Vivant avant figé » — mais jamais gratuit. Deux types de mouvements autorisés :

1. **Le point vert qui pulse** (`adv-pulse`, 2.4 s, `ease-out-emphat` infinite) — signe que la compagnie est joignable.
2. **La bande défilante** (`adv-scroll`, 30 s, linear infinite) — titre qui défile horizontalement en haut de page spectacle.

Durées standard : `--dur-instant` 100 ms (hover), `--dur-fast` 200 ms (transitions couleur), `--dur-base` 300 ms (apparitions), `--dur-slow` 500 ms, `--dur-slower` 800 ms (narratif).

Easings : `--ease-out-soft` (0.33, 0, 0.15, 1) par défaut organique, `--ease-out-emphat` pour apparitions marquées.

**`prefers-reduced-motion: reduce` est respecté absolument** — animations désactivées à 0.01 ms.

### Hover / press states

- **Hover primaire** (bouton noir) : fond passe de `--adv-ink` à `--adv-neutral-800`. Transition 200 ms.
- **Hover secondaire** (bouton bordure noire) : **inversion** complète — fond devient ink, texte devient paper. C'est la transition signature.
- **Hover lien texte** : pas d'underline ajouté (les liens sont déjà soulignés) ; aucune modification.
- **Hover carte spectacle** : l'image reste stable, aucune mise à l'échelle ; seul le curseur indique la cliquabilité.
- **Press / :active** : aucun `transform: scale()`, aucun déplacement. La brutalité de la marque interdit le « bouncy ».
- **:focus-visible** : `outline: 2px solid var(--adv-ink)` avec offset 2 px. Distinct du hover.

### Borders, shadows, radii

- **Bordures fines** : 1 px (`--bw-hairline`) par défaut. 2 px pour focus. Jamais plus.
- **Couleur de bordure par défaut** : `--adv-neutral-200` (subtle) ou `--adv-ink` (fort) — rien entre les deux.
- **Rayons très contenus** :
  - 0 (boutons, cartes spectacle, marquee, stories IG, pages papier)
  - 2 px (inputs)
  - 4 px (boutons UI, cartes)
  - 8 px (modales)
  - 9999 px (uniquement le point vert pulsant)
- **Ombres portées : interdites en usage courant.** Le token `--adv-shadow-md` existe mais n'est utilisé qu'en contexte d'écran d'aperçu (previews) pour détacher une page papier du fond gris — jamais en production.
- **Pas de gradient.** Une seule exception documentée : `linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.85))` sur les stories Instagram photo pour lisibilité du texte blanc — c'est un gradient de protection, pas décoratif.

### Transparence et flou

Aucun usage de `backdrop-filter: blur`. Aucun glassmorphism. L'opacité est utilisée uniquement pour :
- les états `:disabled` (opacity 0.4),
- les flèches hero (opacity 0.7 → 1 au hover),
- les guillemets décoratifs sur story citation (opacity 0.5).

### Layout

- **Conteneurs fixes** : 640 / 900 / 1200 / 1440 px.
- **Breakpoints** : 480 / 768 / 1024 / 1440 px.
- **Corps long** : `max-width: 640px` — règle inviolable pour le confort de lecture sur dossiers et notes d'intention.
- **Pas d'éléments fixés** à part les toasts (notifications système, `--z-toast: 10000`). Pas de header sticky, pas de bouton flottant.
- **Centrage horizontal** : tout conteneur est `margin: 0 auto` avec padding latéral en tokens.

### Cards

Les cartes sont **dépouillées** :
- Pas de drop shadow.
- Pas de bord arrondi au-delà de 4 px.
- Soit aucune bordure (carte spectacle image + texte), soit 1 px `--border-default`, soit 1 px `--adv-ink` pour les cas où il faut affirmer la structure.
- Jamais de couleur de fond différente du paper, sauf `--bg2` (#fafafa) pour bloc code dans la doc.

---

## Iconography

### Système

- **Icons inline SVG, stroke 1.6 px, viewBox 24×24, currentColor.** C'est la règle absolue.
- **Angles arrondis discrets** : `stroke-linecap="round"`, `stroke-linejoin="round"`.
- **Pas de fill** sauf nécessité (point sur le i d'Instagram).
- Le jeu d'icônes internes est **petit et ad hoc** — uniquement ce qui sert vraiment : mail, instagram, plus, arrow-up, external, location, calendar, clock. Copiées depuis `source/03-components/index.html` vers `assets/icons/`.

### Emoji et unicode

- **Aucun emoji** dans les interfaces ni le contenu éditorial.
- Quelques caractères unicode autorisés pour leur sobriété typographique :
  - `●` rond plein — point « Disponible » (vert success).
  - `↗` flèche haut-droite — liens sortants et boutons externes (ex : « Dossier artistique ↗ »).
  - `‹` `›` — flèches hero gauche/droite.
  - `«  »` — guillemets français.
  - `▶` — uniquement sur la vignette vidéo de teaser.

### Substitutions CDN

Si un écran a besoin d'un jeu plus large, la recommandation officielle est **Lucide Icons** ou **Phosphor Icons** en variante « regular » (trait 1.5–1.6 px) — même grammaire que les icônes internes.

CDN Lucide : `https://unpkg.com/lucide-static@latest/icons/<name>.svg`.

### Logos

La compagnie **n'a pas de logo graphique.** Le wordmark est **« À L'OMBRE DES VIVANTS »** composé en Oswald semibold capitales, lettrespacing serré (`-0.02em`), sur deux lignes possibles : `À L'ombre / des vivants`. Ce wordmark est le seul identifiant visuel. On ne dessine pas d'icône, de monogramme ou de marque figurative.

---

## Changelog

### v1.0 — Premier trimestre 2026
- Création initiale du système.
- Typographies : Oswald (titres) et Cabin (textes).
- Palette noir / blanc / vert de signalisation.
- 15 composants de base documentés.
- Patterns pour 6 types de pages.
- Guidelines pour supports papier et réseaux sociaux.
- Tokens CSS et JSON exportables.
- UI kit du site web compagnie.
