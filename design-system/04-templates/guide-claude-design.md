# Guide · Utiliser ce design system avec Claude Design

Ce guide explique comment brancher ce design system sur Claude Design pour que l'outil produise automatiquement du contenu cohérent avec l'identité À l'ombre des vivants.

---

## Étape 1 · Créer un projet Claude Design

1. Aller sur **claude.ai/design** et créer un nouveau projet.
2. Nommer le projet « À l'ombre des vivants ».

---

## Étape 2 · Importer le design system

Lors de l'onboarding, Claude Design propose plusieurs sources. Utiliser dans cet ordre :

**Source 1 · Le fichier de tokens**
Uploader `02-tokens/adv-tokens.json`. Claude Design lit les couleurs, typo, espacements et les applique automatiquement à toute nouvelle création.

**Source 2 · Les exemples de composants**
Uploader le dossier `03-components/` ou au moins le fichier `index.html` comme référence. Claude en déduit les patterns visuels.

**Source 3 · Les exemples de pages**
Uploader les fichiers du dossier `07-exemples/` : ce sont les références d'application qui ancrent le style.

**Source 4 (optionnel) · Le codebase**
Si vous avez accès à votre code WordPress, vous pouvez aussi pointer Claude vers ce repo pour qu'il lise les vrais composants utilisés en production.

---

## Étape 3 · Vérifier que le système est pris en compte

Avant de demander quoi que ce soit, tester avec un prompt simple :

> « Crée-moi un bouton primaire "Réserver" dans le style du design system »

Le résultat doit être :
- Fond noir `#0a0a0a`, texte blanc
- Police Cabin, graisse 600
- Rayon 4 px, padding 12 / 20 px
- Transition douce au survol

Si Claude produit autre chose (bouton bleu, bords très arrondis, autre police), c'est que l'import n'a pas fonctionné correctement. Relancer l'import.

---

## Étape 4 · Prompts efficaces

Quelques exemples de prompts qui marchent bien avec ce design system :

### Pour une nouvelle page web

> « Crée une page "Notre histoire" pour le site de la compagnie. Structure : bande défilante "NOTRE HISTOIRE" en haut, citation d'accroche en serif, 4 paragraphes sur les 10 années de la compagnie, photo pleine largeur au milieu, timeline des créations en bas. Utilise strictement les tokens du design system. »

### Pour un support papier

> « Génère un dossier artistique A4 pour notre nouveau spectacle "[titre]". Reproduis la structure exacte du template `05-papier/dossier-artistique.html` mais adapte le contenu à partir de la note d'intention que je te donne : [texte]. »

### Pour des réseaux sociaux

> « Crée 5 variantes de post Instagram carré pour annoncer notre date à Avignon. Utilise le style des templates `06-social/posts-spectacle.html`. Alterne entre citation typographique, photo + bande titre, et annonce date. »

### Pour une refonte partielle

> « Voici notre page spectacle actuelle : [URL]. Propose 3 variantes de refonte qui gardent exactement le design system, mais améliorent la hiérarchie et la lisibilité sur mobile. »

---

## Règles pour des bons résultats

**Toujours mentionner le design system.** Ne pas dire « fais un beau site », dire « fais un site dans le style du design system À l'ombre des vivants ».

**Pointer vers les exemples.** « Comme le dossier artistique » ou « comme la page contact » oriente Claude bien mieux que des adjectifs vagues.

**Refuser les écarts.** Si Claude propose du violet, des dégradés, de la police Montserrat, dire clairement « Non, utilise strictement les tokens du design system, pas d'improvisation ». Il s'alignera.

**Tester le rendu.** Avant de valider, prévisualiser dans Claude Design ou exporter en HTML pour vérifier dans un navigateur. Un composant qui « a l'air bien » en preview peut avoir des soucis de responsive en réel.

**Affiner avec les commentaires inline.** La doc Claude Design recommande les commentaires inline pour les retouches précises (« resserre l'espacement à 8 px », « remplace cette couleur par `--adv-ink` »).

---

## Ce que Claude Design ne remplace pas

Malgré ses capacités, garder à l'esprit :

- **Le regard éditorial humain.** Claude produit des variantes rapides ; un directeur artistique tranche et valide.
- **La relecture orthographique.** Surtout pour la typographie française (apostrophes, guillemets, espaces insécables).
- **Les tests utilisateurs.** Une page peut être « belle » et inutilisable par votre public.
- **La cohérence long terme.** Après plusieurs pages générées, faire un audit global pour vérifier que rien ne dérive.

---

## Évolutions du design system

Si Claude Design révèle un manque (un composant qui revient souvent et qui n'est pas encore dans le système), c'est le signal pour l'ajouter au design system officiel :

1. Documenter le besoin dans `03-components/index.html`.
2. Ajouter les tokens éventuellement nouveaux dans `02-tokens/`.
3. Créer un exemple dans `07-exemples/`.
4. Incrémenter la version dans le README.
5. Annoncer la mise à jour à l'équipe.

Le design system est un organisme vivant. Plus vous l'utilisez, plus il s'affine.
