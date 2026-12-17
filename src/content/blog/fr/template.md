---
title: Comment écrire un article
description: Un article modèle qui montre toutes les options de mise en forme, les encadrés et les images. C'est un brouillon, il n'apparaît qu'avec npm run dev.
date: 2026-10-26
category: making-of
tags: [astro, modèle]
# cover: ../images/exemple.svg
# coverAlt: Description de l'image de couverture
draft: true
---

Cet article est un **brouillon** : il apparaît avec `npm run dev`, mais il n'est jamais publié. Copiez-le pour démarrer un nouvel article, puis modifiez les champs en haut du fichier.

## Où mettre les articles

- Les articles en français vont dans `src/content/blog/fr/`, ceux en anglais dans `src/content/blog/en/`.
- Le nom du fichier devient l'adresse : `fr/mon-nas.md` est publié sur `/fr/blog/mon-nas`, et `en/mon-nas.md` sur `/blog/mon-nas`.
- **Donnez le même nom de fichier à une traduction** dans l'autre dossier : les deux versions sont alors reliées, avec un bouton « Lire en… » et le changement de langue dans le menu.
- Un article qui n'existe que dans une langue est quand même listé dans l'autre, avec un petit badge de langue.

## Les champs en haut du fichier

Chaque article commence par un bloc entre deux lignes `---` :

- `title` : le titre de l'article.
- `description` : une ou deux phrases, affichées sous le titre, dans la liste et dans le flux RSS.
- `date` : la date de publication, au format `2026-10-26`.
- `updated` : la date de dernière mise à jour, facultative.
- `category` : `home-automation`, `macos`, `making-of` ou `dev`.
- `tags` : des mots-clés facultatifs, comme `[nas, docker]`.
- `cover` : une image de couverture facultative, comme `../images/ma-couverture.jpg`, avec `coverAlt` pour la décrire.
- `draft: true` garde l'article hors du site tant que vous ne le retirez pas.

## Mise en forme du texte

Les paragraphes sont séparés par une ligne vide. Vous pouvez écrire en **gras**, en *italique*, en ~~barré~~, ajouter [un lien](https://github.com/Aervorn) ou du `code en ligne`.

> Une citation ressemble à ça. Pratique pour citer une documentation ou une note de version.

### Une liste d'étapes

1. Écrire l'article dans `src/content/blog/fr/`.
2. Le vérifier avec `npm run dev`.
3. Retirer `draft: true`, commit et push.

### Une liste à cocher

- [x] Rédiger le brouillon
- [ ] Ajouter les captures
- [ ] Relire et publier

## Les encadrés

Un encadré est une citation dont la première ligne est un marqueur entre crochets. Cinq types existent : `NOTE`, `TIP`, `IMPORTANT`, `WARNING` et `CAUTION`. Le titre est ajouté automatiquement, dans la langue de l'article.

```markdown
> [!NOTE]
> Une information utile, que le lecteur peut survoler.

> [!WARNING] Sauvegardez d'abord
> Un titre personnalisé s'écrit après le marqueur.
```

Ce que ça donne :

> [!NOTE]
> Une information utile, que le lecteur peut survoler. On peut y mettre du **gras**, du `code` et [des liens](https://github.com/Aervorn).

> [!TIP]
> Une astuce qui fait gagner du temps.

> [!IMPORTANT]
> Ce qu'il ne faut pas rater pour que ça fonctionne.

> [!WARNING] Sauvegardez d'abord
> Une action qui peut avoir des conséquences : ici le titre est personnalisé.

> [!CAUTION]
> Un risque réel de perte de données ou de panne.

## Du code

```yaml
# configuration.yaml
automation:
  - alias: Lumières éteintes à minuit
    trigger:
      - platform: time
        at: "00:00:00"
    action:
      - service: light.turn_off
        target:
          area_id: salon
```

## Un tableau

| Appareil | Protocole | Pile |
| --- | --- | --- |
| Détecteur de mouvement | Zigbee | CR2032 |
| Thermostat | Thread | AA × 2 |

## Les images

Placez les images dans `src/content/blog/images/` et appelez-les avec un chemin relatif. Le texte entre crochets décrit l'image pour les lecteurs d'écran : ne le laissez pas vide.

```markdown
![Description de l'image](../images/exemple.svg)
*Une légende facultative, en italique juste en dessous.*
```

![Une image d'exemple en dégradé bleu et vert](../images/exemple.svg)
*Une légende facultative, en italique juste en dessous.*

Astro optimise automatiquement les images JPEG, PNG et WebP (tailles adaptées, format moderne). Pour une capture d'écran, préférez le PNG ; pour une photo, le JPEG.

> [!TIP]
> Faites des captures en 2× (Retina) puis laissez Astro les réduire : elles restent nettes sur tous les écrans.

---

Pour terminer : une ligne `---` seule, comme celle au-dessus, trace un séparateur.
