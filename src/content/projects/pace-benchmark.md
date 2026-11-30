---
title: PACE, un benchmark des outils de conception de binders protéiques
summary: J'ai intégré cinq outils de design de novo dans un workflow HPC sur le cluster Baobab, puis comparé leurs résultats sur 20 cibles thérapeutiques.
highlight: Résultat clé, les scores de confiance d'OpenFold3 et l'énergie MM-PBSA divergent nettement, ce qui remet en question l'usage d'un seul score pour trier les designs.
tag: Projet phare
metrics:
  - value: '8 309'
    label: designs évalués
  - value: '20'
    label: cibles thérapeutiques
  - value: '5'
    label: outils d'IA comparés
  - value: '6 / 6'
    label: note du mémoire
context: Mémoire de master, UNIGE, 2026
categories: [bio, sys]
stack: [SLURM, RFdiffusion, BindCraft, BoltzGen, PyRosetta, GROMACS, OpenFold3]
featured: true
order: 1
links:
  - label: Code sur GitHub
    url: https://github.com/TheoSyrvet/pace-binder-benchmark
---

## Le problème

Les outils d'IA capables de concevoir des protéines qui se lient à une cible se multiplient. Mais il est difficile de savoir lequel choisir, car chacun est évalué avec ses propres critères.

## Ce que j'ai fait

J'ai intégré cinq outils (RFdiffusion, BindCraft, BoltzGen, PPDiff et RFantibody) dans un même workflow sur le cluster HPC Baobab de l'Université de Genève. Ensemble, ils ont produit 8 309 designs sur 20 cibles thérapeutiques.

Pour les comparer, j'ai construit PACE (Protein Affinity Comparative Evaluator). Il combine la prédiction de structure avec OpenFold3, des métriques d'interface calculées avec PyRosetta et une estimation de l'énergie de liaison par dynamique moléculaire (MM-PBSA avec GROMACS).

## Résultats

Le classement final place BoltzGen devant BindCraft, RFantibody, RFdiffusion et PPDiff.

Le résultat le plus intéressant est ailleurs. Les scores de confiance d'OpenFold3 et l'énergie MM-PBSA divergent nettement (ρ de Spearman de −0,28), ce qui remet en question l'usage d'un seul score pour trier les designs.

Le mémoire a obtenu la note de 6 sur 6. Le manuscrit est en cours de révision en vue d'une publication.
