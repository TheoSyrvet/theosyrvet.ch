---
title: Un chatbot trilingue qui explique la loi sud-africaine sur les données
summary: Pour une ONG qui mène des enquêtes assistées par IA, un assistant en français, anglais et isiZulu qui répond aux personnes interrogées sur leurs droits, et une page de questions fréquentes qui se réécrit toute seule chaque nuit.
domain: IA
org: Data For Change Foundation
year: "2025 à 2026"
categories: [ia, sys]
stack: [n8n, gpt-4o-mini, Docker, Traefik, VPS Ubuntu, API REST WordPress, JavaScript]
order: 4
metrics:
  - value: '3'
    label: langues, dont l'isiZulu
  - value: '< 3 s'
    label: par réponse
  - value: '0'
    label: intervention humaine
---

## Le problème

Quand une ONG mène des entretiens assistés par IA, elle collecte bien plus que des réponses. Elle capte des voix, donc des données biométriques, souvent auprès de personnes qui n'ont aucune idée de ce qui sera conservé, analysé, ou réutilisé pour entraîner un modèle.

Notre projet, mené avec la Data For Change Foundation, portait sur cette question. L'Afrique du Sud servait de cas pilote, parce qu'elle combine de vrais enjeux de développement et l'un des cadres de protection des données les plus aboutis du continent, la POPIA.

Il fallait donc un canal par lequel une personne interrogée puisse comprendre, dans sa langue, ce qu'on fait de ses données et quels droits elle peut exercer. Sans mobiliser quelqu'un en permanence pour répondre.

## Ce que j'ai construit

J'ai conçu et développé la partie conversationnelle de la plateforme, l'infrastructure qui la fait tourner, et le cadrage juridique du modèle.

Le système repose sur deux chaînes automatisées sous n8n, qui se complètent.

La première répond en direct. Un widget de discussion est intégré au site, avec un écran de consentement POPIA et un sélecteur de langue. La question part vers n8n par un webhook en HTTPS, le modèle gpt-4o-mini la traite avec un prompt qui contient les règles POPIA, l'échange est enregistré, et la réponse revient au visiteur en moins de trois secondes.

La seconde tourne seule, chaque nuit à deux heures. Elle relit toutes les questions posées, les nettoie, les classe par fréquence, regroupe celles qui se ressemblent, retient les cinq sujets les plus demandés, et publie une page de questions fréquentes dans les trois langues via l'API REST de WordPress. Plus le chatbot est utilisé, plus la page devient pertinente, sans qu'une seule ligne soit écrite à la main.

## Le nettoyage avant le modèle

Les données brutes d'un chatbot public sont sales. Avant d'envoyer quoi que ce soit au modèle, un nœud de code écarte les mots de test, les saisies au hasard, les textes de moins de dix caractères et ceux qui ne contiennent pas assez de lettres. Les questions restantes sont normalisées puis regroupées par fréquence, et seul un échantillon trié part vers le modèle.

Ce tri est volontairement déterministe et placé en amont. Le code le fait mieux, gratuitement, là où le modèle serait moins fiable. C'est aussi ce qui limite le coût de chaque appel.

## Tenir le modèle sur un sujet juridique

Sur la protection des données, une réponse approximative n'est pas une maladresse, c'est un risque pour l'organisation. Le prompt système enferme donc le modèle dans un périmètre fermé, celui de l'enquête vocale, de la protection des données et de la POPIA. Hors de ce cadre, il renvoie vers une adresse de contact plutôt que d'improviser.

Il contient aussi des faits vérifiés, que le modèle n'a pas à deviner. Les enregistrements vocaux sont conservés trente jours au plus après transcription. La voix est une donnée biométrique qui exige un consentement explicite. Les personnes disposent de droits d'accès, de rectification et de suppression. Quand c'est utile, la réponse cite l'article correspondant.

Dernière contrainte, le ton. Une réponse sur un texte de loi doit rester compréhensible par quelqu'un qui n'est pas juriste.

## Les trois langues

Le français, l'anglais et l'isiZulu, qui est l'une des langues les plus parlées en Afrique du Sud et donc un vrai enjeu d'accès pour les personnes concernées.

Le chatbot détecte la langue de la question et répond dans la même. Pour la page de questions fréquentes, les trois versions sont générées en un seul appel plutôt qu'en trois. C'est moins lent, moins cher, et surtout cela garde les trois versions cohérentes entre elles, puisqu'elles sortent du même contexte.

## L'hébergement, une question de conformité

Tout tourne sur un serveur privé virtuel sous Ubuntu que nous administrons nous-mêmes. n8n s'exécute dans des conteneurs Docker, derrière un reverse proxy Traefik qui gère les certificats HTTPS automatiquement avec Let's Encrypt.

Ce choix n'est pas qu'une préférence technique. Garder les échanges et la logique de traitement sous le contrôle de l'équipe est un argument de conformité directement aligné sur la POPIA. C'est d'ailleurs la raison pour laquelle nous avons retenu n8n, qui s'héberge soi-même, plutôt qu'un service d'automatisation en ligne.

## Ce qui a résisté

Le modèle avait tendance à emballer le HTML généré dans des blocs de code Markdown, ce qui cassait l'affichage de la page. Une étape de nettoyage systématique a réglé le problème.

WordPress réécrivait certaines adresses de lui-même, ce qui rompait l'URL du webhook. Il a fallu figer cette valeur à la main.

Enfin, l'hébergement mutualisé provoquait des erreurs de connexion à la base et des limitations de débit. D'où le choix de faire tourner la chaîne lourde en dehors des heures de pointe.

Ces ajustements disent quelque chose du métier. Une chaîne d'automatisation fiable tient autant à la gestion des cas limites qu'à la logique principale.

## Ce que c'est, et ce que ce n'est pas

Un pilote qui fonctionne, construit dans le cadre d'un hackathon avec la Data For Change Foundation, et non un service exposé à un trafic réel sur la durée. Les suites que nous avons décrites portent sur la fiabilité des réponses, l'élargissement de l'accès, et la mesure de l'usage dans le temps.
