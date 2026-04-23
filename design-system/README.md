# Design System — À l'ombre des vivants

**Version 1.0** — Premier trimestre 2026

Ce dossier contient le design system complet de la compagnie À l'ombre des vivants. Il définit tous les éléments visuels, les règles d'usage et les composants réutilisables pour produire des supports cohérents — site web, dossiers artistiques, programmes de salle, affiches.

---

## À qui s'adresse ce document

- **Équipe de la compagnie** qui veut produire un document, une page ou une publication sans être designer.
- **Designers et développeurs** (internes ou prestataires) qui interviennent sur les supports.
- **Claude Design et autres outils IA** à qui on fournit ce système comme contexte pour générer des maquettes.

---

## Les 4 principes de marque

Toute décision visuelle se valide contre ces 4 principes. En cas de doute, on revient à eux.

### 1. Éditorial

Le théâtre est d'abord du texte et du corps. Le design met le texte en valeur sans le décorer. Typographie de qualité, hiérarchie claire, justification et interlignage soignés. Si une décoration n'aide pas la lecture, elle disparaît.

### 2. Brut

Pas d'effet pour l'effet. Pas de dégradés, pas d'ombres portées, pas d'animations décoratives. Traits fins, angles droits, noir et blanc par défaut. L'aspect « atelier » plutôt que « studio de com ».

### 3. Vivant

Un point vert qui pulse, un titre qui défile, une carte qu'on peut cliquer. Le design a des signes de vie discrets qui rappellent que la compagnie existe, travaille, répond. Jamais d'animation gratuite ; toujours motivée par le sens.

### 4. Populaire

Le théâtre n'est pas réservé à une élite. Les textes restent accessibles, la navigation claire, les contrastes élevés, les tailles généreuses. On ne fait pas du design pour designers.

---

## Structure du dossier

| Fichier | Contenu | Pour qui |
|---|---|---|
| `README.md` | Ce fichier. Point d'entrée. | Tout le monde |
| `01-foundations.md` | Typo, couleurs, espacements, grilles, mouvements | Designers, devs |
| `02-tokens.css` | Variables CSS prêtes à utiliser | Devs, Claude Design |
| `03-components.html` | Bibliothèque de composants avec code | Devs, intégrateurs |
| `04-patterns.md` | Patterns de pages (spectacle, contact, etc.) | Designers, rédaction |
| `05-print-guidelines.md` | Règles pour dossiers, programmes, affiches | PAO, graphistes |
| `06-content-voice.md` | Ton de voix, règles typographiques françaises | Rédaction, com |
| `07-tokens.json` | Tokens au format standard pour Figma / outils IA | Claude Design, Figma |
| `08-example-spectacle.html` | Page spectacle complète d'exemple | Tous — preuve de concept |

---

## Comment utiliser ce système avec Claude Design

1. Créez un projet Claude Design.
2. Dans les paramètres d'organisation, importez ce dossier complet comme **design system source**.
3. Claude Design lira automatiquement les tokens, les composants et les règles.
4. Toute nouvelle maquette générée respectera la charte sans configuration supplémentaire.

Pour un projet unique, vous pouvez aussi simplement joindre ces fichiers à votre prompt : « Crée une page X en utilisant le design system ci-joint. »

---

## Gouvernance

- **Responsable du système** : à désigner dans l'équipe.
- **Proposer un nouveau composant** : ouvrir une issue ou envoyer un message avec la capture de l'endroit où le composant manque, plus une proposition.
- **Validation** : le responsable tranche, après consultation si besoin.
- **Versioning** : `MAJOR.MINOR.PATCH`. Un changement de couleur ou d'espacement est un `MINOR`. Un changement de police est un `MAJOR`.
- **Changelog** : tenu dans ce README en bas.

---

## Changelog

### v1.0 — Premier trimestre 2026
- Création initiale du système.
- Typographies : Oswald (titres) et Cabin (textes).
- Palette noir / blanc / vert de signalisation.
- 15 composants de base documentés.
- Patterns pour 6 types de pages.
- Guidelines pour supports papier.
- Tokens CSS et JSON exportables.
- Exemple d'application : page spectacle complète.
