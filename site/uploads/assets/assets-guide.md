# Guide des assets — À l'ombre des vivants

> Tous les fichiers sont dans `site/uploads/assets/`.
> Nomenclature uniforme : `[page]-[description].[ext]` ou `global-[description].[ext]`.
> 17 fichiers, 0 doublon.

---

## Nomenclature

| Préfixe | Usage |
|---|---|
| `global-` | Asset commun à toutes les pages (logo, etc.) |
| `accueil-` | Images de la page d'accueil |
| `compagnie-` | Images de la page La compagnie |
| `spectacle-[nom]-` | Images spécifiques à un spectacle |

---

## Assets utilisés dans le site local (`Accueil.html`)

| Fichier | Rôle |
|---|---|
| `global-logo.png` | Header — logo transparent, toutes les pages |
| `accueil-hero.avif` | Hero — image de fond principale + preset "Liberté" |
| `accueil-caillou.avif` | Hero — presets "Digue" et "Rue" |
| `accueil-area-boy.jpg` | Hero preset "Scène" **et** fond section Spectacles — *Area Boy* |
| `accueil-visage.jpeg` | Hero preset "Portrait" **et** fond section Spectacles — *Sur mon visage* |
| `accueil-fauves.png` | Section Spectacles — fond *Fauves* |
| `accueil-gorille.jpeg` | Section Spectacles — fond *Le Gorille* |

---

## Assets à intégrer sur WordPress

### Page — Accueil (`/`)

| Fichier | Où | Indice |
|---|---|---|
| `accueil-fauves.png` | Bloc "À l'affiche" ou bandeau événement | Affiche de *Fauves* — peut aussi servir de visuel événement en page d'accueil |

---

### Page — La compagnie (`/la-compagnie/`)

| Fichier | Où | Indice |
|---|---|---|
| `compagnie-hero.webp` | Arrière-plan de section | Image de fond pleine largeur utilisée sur cette page et `/action-culturelle-2/` côté WordPress |
| `accueil-visage.jpeg` | Section portrait de l'équipe | Photo de Marion & Isham — illustre la section "L'histoire de la compagnie" |

---

### Page — The Beatification Of Area Boy (`/portfolio/the-beatifiction/`)

| Fichier | Où | Indice |
|---|---|---|
| `accueil-area-boy.jpg` | Image principale / hero de la page | Photo principale du spectacle |
| `spectacle-visage-scene-1.jpg` | Section dossier artistique | ⚠️ Apparaît sur cette page WordPress mais semble appartenir à *Sur mon visage* — à clarifier |
| `spectacle-visage-scene-2.jpg` | Section dossier artistique | Même remarque |
| `spectacle-visage-scene-3.jpg` | Galerie / "En images" | Idem |

---

### Page — Sur mon visage (`/portfolio/sur-mon-visage/`)

| Fichier | Où | Indice |
|---|---|---|
| `accueil-visage.jpeg` | Image principale / hero de la page | Portrait de Marion & Isham — visuel principal |
| `spectacle-visage-scene-1.jpg` | Section dossier artistique | Couverture du dossier artistique |
| `spectacle-visage-scene-2.jpg` | Section dossier artistique | Page 2 du dossier |
| `spectacle-visage-scene-3.jpg` | Galerie / "En images" | Photo de répétition |

---

### Page — Le Gorille (`/portfolio/le-gorille-ou-limpossibilite-detre-humain/`)

| Fichier | Où | Indice |
|---|---|---|
| `accueil-gorille.jpeg` | Image secondaire ou galerie | Photo de scène principale |
| `spectacle-gorille-livre.png` | Image principale / hero | Affiche avec fond transparent — zone mise en avant |
| `spectacle-gorille-scene-1.jpg` | Galerie photo | Photo de scène |
| `spectacle-gorille-scene-2.jpg` | Galerie photo | Photo de scène |
| `spectacle-gorille-scene-3.jpg` | Galerie photo | Photo de scène |
| `spectacle-gorille-scene-4.jpg` | Galerie photo | Photo de scène |

---

### Page — Action culturelle (`/action-culturelle-2/`)

| Fichier | Où | Indice |
|---|---|---|
| `compagnie-hero.webp` | Arrière-plan de section | Même fond que La compagnie |

---

## ⚠️ Points à clarifier avec la compagnie

1. **`spectacle-visage-scene-*.jpg`** — Ces images apparaissent sur les pages *Area Boy* et *Sur mon visage* côté WordPress. Confirmer à quel spectacle elles appartiennent réellement.
