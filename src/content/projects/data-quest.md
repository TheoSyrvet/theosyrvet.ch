---
title: Data Quest, transformer l'ignorance en action
summary: Une application mobile gamifiée qui apprend aux étudiants à protéger leurs données, conçue de l'enquête utilisateur jusqu'à un prototype interactif de 129 écrans, et mesurée à chaque étape.
domain: UX
org: Cours IPM, UNIGE
year: "2026"
categories: [ux]
stack: [Recherche utilisateur, Prototypage papier, Figma, Tests d'utilisabilité, SUS]
links:
  - label: Le fichier Figma, 129 écrans
    url: https://www.figma.com/design/FYblA2wbyEG0DbvvhX0g1G/figma-data-quest-raoeun-Theo?node-id=0-1
order: 6
metrics:
  - value: '62'
    label: réponses à l'enquête
  - value: '129'
    label: écrans dans le prototype
  - value: '86 / 100'
    label: score d'utilisabilité final
---

## Le problème

Les étudiants vivent en ligne et leurs données circulent sans qu'ils sachent vraiment où. Notre enquête auprès de 62 étudiants l'a confirmé sans ambiguïté. Soixante-douze pour cent ne lisent jamais ou rarement les conditions d'utilisation avant d'accepter. Soixante-trois pour cent ont déjà eu le sentiment que leurs données avaient été mal utilisées. Et soixante-dix-neuf pour cent ignorent, ou ne savent que vaguement, quelles données leur propre université collecte sur eux.

Ce qui les bloque n'est pas l'indifférence. Quatre-vingt-quatre pour cent s'estiment responsables de la protection de leurs données. Les freins cités sont la complexité perçue, pour quarante-cinq pour cent, et le fait de ne pas savoir par où commencer, pour quarante pour cent.

La conclusion était donc claire. Il ne fallait pas produire une énième sensibilisation sérieuse, mais quelque chose qu'on a envie d'ouvrir.

## La réponse, un jeu

Data Quest emprunte son vocabulaire à Candy Crush et à Super Mario. Un personnage progresse sur une carte de niveaux, gagne des pièces, débloque des succès et dépense ses points dans une boutique.

Les niveaux alternent deux formes. Un quiz, cinq questions sur la LPD suisse et le RGPD, avec quatre bonnes réponses exigées pour valider. Ou une action concrète, une mission à réaliser pour de vrai dans une autre application, comme sécuriser son compte Instagram en suivant une liste de vérification.

Cette alternance est le cœur du concept. On apprend une notion, puis on l'applique immédiatement sur son propre téléphone.

![Trois écrans du prototype papier, la carte des niveaux, un quiz et une mission Instagram](/data-quest-papier.jpg)

L'application a été renommée en cours de route, ce qui explique l'ancien titre encore visible sur les premières maquettes.

Deux personas ont guidé ces choix, nés de la recherche utilisateur. Lina, vingt ans, hyper-connectée mais déconnectée des risques, qui clique sur Accepter pour que la notification disparaisse. Et Yassine, vingt-trois ans, curieux mais paralysé par la technique, pour qui les menus de Google sont un labyrinthe.

## Trois interfaces, une seule retenue

Plutôt que de choisir la page d'accueil entre nous, nous avons dessiné trois versions et laissé quatorze testeurs trancher, en pensant à voix haute.

![Les trois versions testées de la page d'accueil](/data-quest-abc.jpg)

Notre hypothèse était que la version immersive l'emporterait pour sa hiérarchie claire. Elle a gagné, avec six voix sur quatorze, mais pour une raison que nous n'avions pas anticipée. Les testeurs ont dit qu'un paysage plein écran allégeait la gravité du sujet. La version avec barre latérale a été écartée comme trop dense pour du mobile, et la grille de six cartes parce que l'œil ne savait pas où commencer.

Le bouton principal a été identifié immédiatement par cent pour cent des participants, et le chemin vers la boutique jugé intuitif par tous. Le score d'utilisabilité standardisé de cette première phase s'établissait à 82,1 sur 100.

Les critiques, elles, portaient ailleurs. Le retour obligatoire à la carte entre deux niveaux cassait le rythme, les termes techniques comme LPD ou 2FA n'étaient pas compris, et rien n'expliquait le concept dès l'accueil.

## Le prototype interactif

La version haute fidélité a été construite sur Figma. Cent vingt-neuf écrans au format iPhone 16, sept modules complets, une identité pixel-art avec une palette stricte de douze couleurs, et un enchaînement entièrement navigable.

![Deux écrans du prototype interactif réalisé sur Figma](/data-quest-figma.jpg)

La vraie difficulté n'était pas de dessiner un bel écran, mais de tenir une hiérarchie visuelle cohérente sur cent vingt-neuf. Côté technique, il a fallu corriger des délais d'animation qui rendaient les transitions poussives.

Les critiques de la phase papier ont toutes été traitées. Un bouton mène directement au niveau suivant depuis l'écran de victoire, et le concept est annoncé dès l'accueil.

## Le résultat

Le test final donne un score d'utilisabilité de 86 sur 100, soit un grade A, contre 82,1 pour le prototype papier. La progression est mesurée, pas affirmée.

Elle vient avec sa limite, que nous signalons dans le rapport. Ce dernier test ne portait que sur cinq participants, ce qui interdit toute généralisation. Les deux questions qui pénalisent encore le score portent sur la complexité perçue.

Cinq itérations successives séparent la première enquête du prototype final, de l'analyse au papier puis à Figma. Les deux recommandations qui restent sont un glossaire cliquable pour les termes juridiques, et une série de tests sur Android.

Le projet a été mené avec Raouen Ben Ali, dans le cours d'interfaces personne-machine de l'Université de Genève, avec un client réel.
