---
title: PACE, un benchmark des outils de conception de binders protéiques
summary: Cinq méthodes d'IA générative évaluées sur les mêmes vingt cibles, avec un juge indépendant, pour répondre à une question que la littérature laissait ouverte.
highlight: Résultat principal, les scores internes des méthodes sont trompeurs. RFantibody se juge excellent sur sa propre échelle mais arrive dernier, et rien ne laissait deviner la domination de BoltzGen.
domain: Bioinformatique
org: Mémoire de master, UNIGE
year: "2026"
categories: [bio, sys]
stack: [SLURM, RFdiffusion, BindCraft, BoltzGen, PyRosetta, GROMACS, OpenFold3]
featured: true
viewer: true
order: 1
metrics:
  - value: '8 309'
    label: designs évalués
  - value: '20'
    label: cibles thérapeutiques
  - value: '10 715 h'
    label: de calcul GPU
  - value: '6 / 6'
    label: note du mémoire
ranking:
  - name: BoltzGen
    score: '0,53'
    note: '147 h par cible'
  - name: BindCraft
    score: '0,42'
    note: '177 h par cible'
  - name: PPDiff
    score: '0,35'
    note: '42 h par cible'
  - name: RFdiffusion
    score: '0,30'
    note: '82 h par cible'
  - name: RFantibody
    score: '0,29'
    note: '79 h par cible'
rankingTitle: Qualité moyenne des cinq meilleurs designs
rankingNote: Score cpi, de 0 à 1, mesuré par PACE sur les vingt cibles.
links:
  - label: Code sur GitHub
    url: https://github.com/TheoSyrvet/pace-binder-benchmark
  - label: Mémoire complet, PDF
    url: /memoire-theo-syrvet.pdf
---

## La question

Concevoir une petite protéine qui vient se fixer sur une cible précise, un binder, était hors de portée il y a cinq ans. Depuis AlphaFold2, les méthodes génératives se sont multipliées et chacune annonce de beaux résultats.

Le problème est qu'elles ne sont pas comparables. Chaque méthode est publiée par ses auteurs, sur les cibles qu'ils ont choisies, avec leurs propres métriques et leur propre protocole. Un laboratoire qui veut concevoir un binder contre une cible donnée n'a donc aucun moyen de savoir laquelle employer.

## Ce que j'ai construit

J'ai intégré cinq méthodes dans un même workflow sur le cluster de calcul Baobab de l'Université de Genève, puis je les ai lancées sur vingt cibles thérapeutiques, des régulateurs oncogéniques aux récepteurs couplés aux protéines G, en imposant à chacune les mêmes sites de liaison. En tout, 8 309 designs et près de 10 715 heures de calcul GPU.

L'évaluation se fait à trois niveaux. Chaque méthode trie d'abord ses designs avec son propre système, tel que ses auteurs le publient. Les candidats retenus passent ensuite par PACE, un juge commun que j'ai construit pour l'occasion, qui combine OpenFold3, un modèle de repliement entraîné indépendamment, et PyRosetta, un modèle physique sans réseau de neurones. Enfin, les meilleurs designs partent en simulation de dynamique moléculaire sous GROMACS, en solvant explicite.

## Le classement

Sur la qualité d'interface mesurée par PACE, BoltzGen arrive en tête avec un score de 0,53, devant BindCraft à 0,42, PPDiff à 0,35, puis RFdiffusion et RFantibody à 0,30 et 0,29.

Le coût de calcul raconte une autre histoire. BindCraft est la plus gourmande avec 3 743 heures de GPU au total, tandis que PPDiff produit des résultats honnêtes pour 918 heures seulement. BoltzGen obtient donc la meilleure qualité sans être la plus chère, et PPDiff offre le meilleur rendement quand le budget de calcul est limité.

## Le résultat qui compte

Les scores internes des méthodes sont trompeurs. RFantibody obtient d'excellentes valeurs sur sa propre échelle, régulières sur presque toutes les cibles, ce qui laisserait croire à une méthode très performante. PACE le classe pourtant dernier. À l'inverse, rien dans les scores natifs ne laissait deviner la domination de BoltzGen.

L'explication est simple. Un modèle de prédiction juge favorablement les designs qu'il a lui-même guidés, et son verdict n'est donc pas neutre. PACE découvre chaque design sans l'avoir produit.

La dynamique moléculaire vient confirmer ce classement par un chemin totalement différent, puisqu'elle ne repose sur aucun réseau de neurones mais sur la physique. BindCraft et BoltzGen y dominent nettement, autour de 180 et 157 kilojoules par mole d'énergie de liaison, avec les interfaces les plus stables dans le temps. Ce troisième juge écarte la crainte d'un biais en faveur de BoltzGen, qui partage une parenté d'architecture avec OpenFold3.

## Une limite que j'ai cherchée moi-même

Pour éprouver PACE, j'ai voulu lui soumettre des binders naturels, c'est-à-dire les vrais partenaires biologiques des cibles, comme le peptide p53 pour MDM2. Un bon évaluateur devrait les reconnaître.

Le résultat est l'inverse. Ces complexes validés par la biologie obtiennent un score moyen de 0,13, contre 0,42 pour mes meilleurs designs. Pire, le vrai complexe n'arrive en tête de sa ligne que sur trois cibles sur onze, et les deux prédicteurs testés donnent le même verdict.

L'explication tient probablement à l'échelle. Les binders naturels vont de 7 à 597 résidus, un facteur 85, et le score se normalise par le nombre de résidus, si bien qu'un court peptide n'a presque pas de structure propre à mesurer. PACE reste donc fiable pour comparer des designs de taille homogène, ce qui est exactement le cas du benchmark, mais il ne s'utilise pas tel quel sur des binders de tailles très différentes.

## Et après

Le code d'orchestration est public et documenté, de sorte qu'un tiers peut rejouer chaque étape, et le protocole s'applique tel quel à toute nouvelle méthode. Le manuscrit est en cours de révision en vue d'une publication, et la suite logique est la validation expérimentale des candidats de tête, dont huit dépassent un score de 0,80.
