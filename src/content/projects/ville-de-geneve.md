---
title: Un système de vélos électriques partagés pour la Ville de Genève
summary: Concevoir un service entier sur le papier, des objectifs de la municipalité jusqu'aux règles qui gouvernent chaque vélo, avant qu'une seule ligne de code ne soit écrite.
domain: Systèmes
org: UNIGE
year: "2025"
categories: [sys]
stack: [Agile Scrum, Architecture, Analyse des besoins, Modélisation des processus, RGPD]
order: 5
metrics:
  - value: '8'
    label: objectifs stratégiques
  - value: '6'
    label: processus modélisés
  - value: '26'
    label: règles de gestion
---

## Le problème

Un système de vélos partagés n'échoue presque jamais sur son application mobile. Il échoue sur le terrain. Les stations se vident aux heures de pointe et débordent ailleurs, la maintenance arrive après la panne plutôt qu'avant, et les coûts d'exploitation grimpent sans que le service s'améliore.

Notre travail, dans le cours de gestion de systèmes d'information, consistait à concevoir le système entier avant toute réalisation. Pas une maquette d'application, mais l'architecture de ce que la municipalité devrait réellement piloter. Le cadrage suivait la méthode Agile Scrum.

## La démarche

Nous sommes partis des acteurs, en les classant selon ce que le projet leur fait. Les bénéficiaires, habitants, étudiants, touristes et municipalité. Les garants et assistants, développeurs, service informatique et techniciens. Les partenaires, sponsors, fournisseurs et État. Et les perdants, concurrents, automobilistes et taxis, qu'il serait commode d'oublier mais qui pèsent sur l'acceptation du projet.

De là sont nés huit objectifs, de la mobilité durable à la conformité réglementaire, puis leur décomposition en quatre objectifs de système d'information, la location, la maintenance, la redistribution et la sécurité.

Le modèle de concepts fixe ensuite le vocabulaire du système, quatorze notions qui vont de l'usager et son abonnement jusqu'au ticket de maintenance et à la tournée de distribution. Six processus décrivent comment tout cela fonctionne ensemble.

## De l'analyse à l'architecture

Une fois les besoins stabilisés, le système a été découpé en cinq sous-systèmes et dix-huit composants, puis traduit en une feuille de route de mise en oeuvre en trois vagues.

Ce découpage n'est pas un exercice de style. Il décide de ce qui peut être livré en premier, de ce qui doit attendre, et de ce qui peut évoluer sans tout casser. Une municipalité ne déploie pas un service de mobilité d'un bloc, elle l'ouvre progressivement, et l'architecture doit le permettre.

## Les règles, là où le système devient concret

Vingt-six règles de gestion traduisent les intentions en décisions automatiques. Ce sont elles qui rendent le modèle exploitable.

Quand une station atteint quatre-vingt-dix pour cent de sa capacité, une redistribution se déclenche. Quand elle tombe sous dix pour cent, un transfert prioritaire est programmé, et les stations proches des gares et des universités passent devant les autres. Un vélo qui dépasse cent cinquante locations sans entretien part en révision préventive, et un vélo signalé en panne est désactivé immédiatement, puis remis en service seulement après contrôle qualité.

D'autres règles cadrent l'usage. L'âge minimum est de seize ans, la location dure une heure au plus, un utilisateur ne peut avoir qu'un vélo à la fois, et les étudiants bénéficient de trente pour cent de réduction.

Une règle sort du lot, parce qu'elle porte sur les autres. Tous ces seuils, les quatre-vingt-dix pour cent, les dix pour cent, les cent cinquante locations, doivent être réévalués au moins une fois par an à la lumière des données réelles. Un système qui fige ses seuils le jour de sa conception vieillit mal.

## Les exigences non fonctionnelles

Elles disent la qualité attendue plutôt que la fonction. Un temps de réponse inférieur à trois secondes et une mise à jour en temps réel. Une disponibilité d'au moins quatre-vingt-dix-neuf pour cent et une tolérance aux pannes de stations. Des paiements conformes à la norme PCI DSS, et une protection des données conforme au RGPD.

## Ce que j'en retiens

J'ai pris en charge l'introduction et la conclusion du travail, c'est-à-dire la cohérence de l'ensemble, ce qui oblige à comprendre chaque partie produite par les autres.

Le projet m'a surtout appris que la valeur d'un tel système ne tient pas à son interface. Elle tient à l'interconnexion des processus, une logistique qui anticipe les stations vides au lieu de les constater, une maintenance déclenchée par les données plutôt que par la panne, et une offre ciblée qui garantit l'adoption. Aligner des exigences techniques sur des objectifs politiques est un exercice en soi, et c'est précisément ce qu'on attend d'un système d'information.
