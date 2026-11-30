---
title: BeeCoach, un coach IA local pour le travail en équipe
summary: Un assistant pédagogique qui tourne entièrement hors ligne dans un boîtier, et qui aide les équipes à s'organiser sans jamais produire le travail à leur place.
domain: IA
org: UNIGE et Beekee
year: "2025"
categories: [ia, sys]
stack: [Raspberry Pi 5, Hailo-8L, Petits modèles de langage, Reconnaissance vocale, Synthèse vocale]
order: 3
metrics:
  - value: '4'
    label: entretiens de terrain
  - value: '3'
    label: modes d'intervention
  - value: '0'
    label: donnée envoyée dans le cloud
---

## Le problème

À l'université, les outils d'IA s'installent dans les travaux de groupe sans cadre clair. Le risque n'est pas qu'ils aident, mais qu'ils remplacent. Quand un assistant rédige le rapport et structure les idées, les étudiants perdent exactement ce que le travail collectif devait leur apprendre.

Nous sommes partis d'un constat tiré de nos entretiens. Lors des hackathons et des projets de groupe, la difficulté vient rarement du niveau individuel. Elle vient de l'organisation collective, du temps mal réparti, des discussions qui tournent en rond et des décisions qui ne se prennent jamais.

## Ce que nous avons conçu

BeeCoach est un coach pédagogique intégré à la BeeKee Box, une plateforme d'apprentissage qui fonctionne sans connexion. Il écoute les échanges du groupe, suit l'avancement du projet et intervient pour aider à structurer, jamais pour produire le contenu.

Tout se passe en local, de la capture audio à la réponse vocale. La transcription, le modèle de langage et la synthèse vocale tournent dans le boîtier, et aucune donnée ne part vers un service externe. Dans un contexte universitaire, où les échanges d'un groupe sont tout sauf anodins, c'était une condition de départ.

Le travail a été mené à quatre, dans le cadre du cours Open Science et du hackathon hackademIA, en nous appuyant sur des entretiens avec le cofondateur de BeeKee, un étudiant habitué des hackathons et un coach.

## Un résultat de conception, le dosage de l'intervention

Un coach qui parle trop devient une nuisance. Nous avons donc défini trois modes, que le groupe choisit.

À la demande, BeeCoach ne dit rien tant qu'on ne le sollicite pas. En mode ritualisé, il intervient aux moments clés, les transitions de phase et les points d'étape. En mode conditionnel, il ne se manifeste que dans des cas précis, un retard, une discussion qui tourne en rond, un temps de parole très déséquilibré.

C'est l'un des apports du projet. L'acceptabilité d'un coach IA tient moins à la qualité de ses réponses qu'à la maîtrise de son niveau d'intervention.

## Ce que le hackathon a établi techniquement

J'ai travaillé sur les résultats et les perspectives du projet, c'est-à-dire sur ce qu'il faudrait pour que le boîtier tienne la charge.

Le Raspberry Pi 4 de la BeeKee Box ne suffit pas. Il faut passer à un Pi 5 doté de 8 Go de mémoire pour charger un petit modèle de langage tout en gardant les services existants, comme Moodle. L'inférence sur le processeur seul sature le système et rend l'échange vocal poussif, ce qui impose un accélérateur Hailo-8L branché en PCIe.

La chaleur devient alors le vrai sujet. La transcription continue et l'inférence font grimper la température vite, et le boîtier est pensé pour des environnements peu ventilés. Il faut un dissipateur, une ventilation active, un volume interne plus grand, et une régulation logicielle qui met les réponses en pause avant le seuil critique plutôt que de laisser le système s'arrêter net au milieu d'une session.

Reste l'autonomie. Faire tourner une IA en local vide la batterie bien plus vite qu'un usage normal, alors qu'un hackathon dure parfois plus de huit heures. Le projet conclut sur une batterie plus grande et un stockage d'énergie externe, qui déporte une partie de la chaleur hors du boîtier.

## Ce que ça prouve, et ce que ça ne prouve pas

Le projet est une preuve de faisabilité, pas un produit. Il montre qu'un coach IA local est possible sur ce type de matériel, à condition de faire évoluer l'architecture, et il pose les règles d'intervention qui le rendraient acceptable.

Deux limites restent franches. La reconnaissance vocale souffre dès que l'environnement sonore se dégrade, et elle reste sensible aux accents et aux conversations qui se chevauchent, ce qui est précisément la situation d'un groupe au travail. Et rien n'a encore été testé en conditions réelles, lors d'un vrai hackathon, avec de vrais étudiants.

Parmi les suites envisagées figure un essai avec une ONG comme Médecins Sans Frontières, pour éprouver le boîtier là où il fait chaud, poussiéreux, et où la connexion n'existe pas.
