---
title: Confidentialité
description: Ce que ce site et les applis Aervorn collectent à votre sujet. En bref, rien.
updated: 2026-12-29
---

En bref : **ni ce site ni mes applis ne collectent quoi que ce soit à votre sujet.** Pas de compte, pas de statistiques, pas de publicité, pas de cookies de suivi.

## Ce site

Ce site est un ensemble de pages statiques. Il n'utilise pas de cookies, n'exécute aucun script de statistiques ou de suivi et n'intègre aucun contenu de réseau social. Les polices sont servies par le site lui-même : votre navigateur ne contacte ni Google ni aucun autre tiers pour les afficher.

Le site est hébergé par [GitHub Pages](https://pages.github.com). Comme tout hébergeur, GitHub reçoit des données techniques quand vous chargez une page, comme votre adresse IP, et peut les conserver pour des raisons de sécurité et de fonctionnement. Je n'y ai pas accès. Les détails sont dans la [déclaration de confidentialité de GitHub](https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement).

## Navloom

Navloom ne collecte rien et n'envoie rien vous concernant. Il lit les favoris, les icônes et quelques réglages de vos navigateurs (noms des profils, état de la synchro) sur votre Mac, et ne les modifie que lorsque vous le demandez.

Les seules requêtes réseau sont faites par la recherche d'icônes et la vérification des liens, directement vers les sites de vos propres favoris, pour récupérer leurs icônes ou vérifier qu'ils répondent. Pendant cette vérification, GitHub est aussi contacté pour savoir si votre connexion marche. Rien ne passe par un serveur à moi.

## Flux

Flux ne collecte rien et n'envoie rien vous concernant. Vos flux, articles, favoris et réglages sont stockés sur votre Mac.

Les seules requêtes réseau vont vers les sites auxquels vous êtes abonné : leurs flux, les pages des articles, leurs images et leurs icônes. Si vous activez la synchro ou la sauvegarde, Flux enregistre ses fichiers dans votre propre iCloud Drive, auquel vous seul avez accès.

## Vestora

Vestora ne collecte rien et n'envoie rien vous concernant. Vos attributions, ventes et revenus du foyer restent sur votre Mac et, chiffrés avec votre mot de passe, dans vos propres sauvegardes.

Les seules requêtes réseau récupèrent le cours de l'action et le taux €/$ (Twelve Data, avec votre propre clé), le taux de référence de la BCE (Frankfurter), des actualités publiques sur l'entreprise (Yahoo Finance et Google News) et, si vous le demandez, le barème officiel de l'impôt sur le revenu (service-public.gouv.fr). Aucune de ces requêtes ne contient vos quantités, montants ou revenus.

## Octopus

Octopus ne collecte rien et n'envoie rien vous concernant. Il exécute Mole et les outils système que vous lancez sur votre Mac, exactement comme depuis le Terminal.

Les seules requêtes réseau qu'il fait lui-même vérifient la dernière version de Mole sur GitHub et, dans la vue Réseau, votre adresse IP publique (ipify).

## LabPanel

LabPanel ne collecte rien et n'envoie rien vous concernant. Il ouvre les interfaces web de vos propres services, aux adresses que vous saisissez, et leurs cookies restent sur votre Mac, séparément pour chaque service. Les identifiants enregistrés pour la connexion automatique sont gardés dans votre trousseau macOS.

En dehors des pages de vos services, ses seules requêtes réseau vérifient une fois par minute que chaque service répond et téléchargent les icônes officielles des services, ensuite gardées en cache (Dashboard Icons, via jsDelivr).

## Nuvora

Nuvora ne collecte rien et n'envoie rien vous concernant. Vos canvas et les fichiers que vous y ajoutez restent sur votre Mac, sans compte ni cloud. Les notes vocales sont transcrites sur votre Mac par la reconnaissance vocale de macOS : l'audio n'en sort jamais.

Sa seule requête réseau lit le titre, l'image et l'icône d'un lien web que vous ajoutez à un canvas, une seule fois, sur le site lui-même ; c'est désactivable dans ses réglages.

Si vous l'activez, son serveur pour les applis d'IA (MCP) n'écoute que sur votre Mac (127.0.0.1) et demande un jeton ; Nuvora n'envoie rien de lui-même à ces applis. Ce qu'une appli d'IA fait de ce qu'elle lit dépend de cette appli.

## Glypho

Glypho ne collecte rien et n'envoie rien vous concernant. Vos icônes restent dans le dossier que vous choisissez (qui peut être dans votre propre iCloud Drive), sans compte ni statistiques.

Ses seules requêtes réseau sont celles que vous déclenchez : une recherche d'icônes en ligne, envoyée au service que vous choisissez (macOSicons, selfh.st/icons, Dashboard Icons ou Iconify), un import depuis une adresse web, fait auprès de cette adresse elle-même, et un téléchargement de favicons, fait auprès des sites que vous saisissez. La clé de macOSicons, si vous l'utilisez, est celle que vous saisissez vous-même.

## ForkWatch

ForkWatch tourne sur votre propre serveur et ne m'envoie rien. Ses données restent dans le dossier que vous choisissez sur ce serveur.

Il contacte les hébergeurs Git des dépôts surveillés pour détecter les changements. Si vous les configurez, il appelle aussi l'API GitHub avec votre jeton (pour synchroniser vos forks) et envoie des notifications à votre webhook Discord.

## Téléchargements et mises à jour

Les applis se téléchargent depuis GitHub. GitHub peut enregistrer le téléchargement comme toute autre requête. Vestora, Octopus et LabPanel consultent leur dépôt GitHub une fois par jour pour savoir si une nouvelle version existe, Nuvora à chaque lancement, Flux, Glypho et Navloom à chaque lancement puis toutes les 24 heures ; c'est désactivable dans leurs réglages.

## Contact

Pour toute question, ouvrez un ticket sur le dépôt GitHub de l'appli concernée : [Navloom](https://github.com/Aervorn/MacOS_Navloom/issues), [Flux](https://github.com/Aervorn/MacOS_Flux/issues), [Vestora](https://github.com/Aervorn/MacOS_Vestora/issues), [Octopus](https://github.com/Aervorn/MacOS_Octopus/issues), [LabPanel](https://github.com/Aervorn/MacOS_LabPanel/issues), [Nuvora](https://github.com/Aervorn/MacOS_Nuvora/issues), [Glypho](https://github.com/Aervorn/MacOS_Glypho/issues) ou [ForkWatch](https://github.com/Aervorn/Docker_ForkWatch/issues).
