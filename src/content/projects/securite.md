---
title: Sécurité de la tokenisation blockchain, et une attaque par rejeu reproduite
summary: Un travail de sécurité avancée qui classe les menaces des écosystèmes tokenisés, dissèque quatre incidents réels, puis redescend jusqu'à la signature pour montrer comment une transaction Ethereum pouvait être rejouée d'une chaîne à l'autre.
domain: Sécurité
org: UNIGE
year: "2026"
categories: [sec]
stack: [Ethereum, ECDSA, secp256k1, Keccak-256, RLP, Python]
order: 9
metrics:
  - value: '4'
    label: incidents réels analysés
  - value: '625 M$'
    label: détournés sur Ronin
  - value: '6'
    label: audits qui n'avaient rien vu
links:
  - label: Rapport complet, PDF
    url: /advanced-security-theo-syrvet.pdf
  - label: Notebook de la démonstration
    url: /replay-attack-demo.ipynb
---

## Le constat de départ

La tokenisation est devenue une infrastructure financière à part entière. Les actifs bloqués dans la finance décentralisée se comptent en dizaines de milliards, et les actifs du monde réel représentés sous forme de jetons ont été multipliés par quatre en une année.

Les pertes suivent la même courbe. Environ 2,2 milliards de dollars en 2024, 3,4 milliards en 2025, dont 1,5 milliard pour le seul piratage de Bybit.

Pourtant, les fondations cryptographiques de la blockchain n'ont jamais vraiment cédé. Les failles sont ailleurs, dans le code des applications construites par-dessus, dans la façon dont les protocoles vont chercher des données extérieures, et dans la manière dont ils sont gouvernés. Analyser la sécurité d'un système tokenisé oblige donc à regarder bien au-delà de la cryptographie.

## Quatre incidents, trois façons d'échouer

**Ronin Bridge** paraissait décentralisé. Neuf validateurs, cinq signatures requises pour autoriser un retrait. Sauf que quatre des neuf étaient opérés par la même entreprise. Six cent vingt-cinq millions de dollars sont partis, et personne ne s'en est aperçu pendant six jours, sur une infrastructure dont la transparence est pourtant l'argument principal. Le FBI a ensuite attribué l'attaque au groupe Lazarus.

**Euler Finance** avait été audité par six cabinets différents. Aucun n'a vu la faille de la fonction `donateToReserves`, qui oubliait de vérifier la solvabilité de l'utilisateur après l'opération. Cent quatre-vingt-dix-sept millions de dollars. La leçon est précise, un audit examine les fonctions une par une, alors que les attaques modernes exploitent leur composition.

**Multichain** montre qu'une bonne cryptographie ne sert à rien quand la gouvernance et la sécurité des opérateurs sont défaillantes.

Les trois convergent. L'essentiel des pertes ne vient pas de la cryptographie, mais du code, de la gestion et de la structure des équipes.

## L'attaque par rejeu, l'exception

J'ai choisi cette attaque parce qu'elle fait exception. Elle n'est ni un défaut d'exploitation, ni un bug applicatif, ni un problème de gouvernance. Elle touche directement la couche cryptographique, au cœur du mécanisme de signature.

Avant 2016, une transaction Ethereum tenait en six champs, et la signature portait sur l'empreinte de ces six champs. Aucun n'identifiait le réseau de destination. Le compteur de transactions empêchait bien de rejouer deux fois la même opération sur une chaîne, mais rien n'empêchait de la rejouer sur une autre.

Après la scission entre Ethereum et Ethereum Classic, les deux chaînes partageaient les mêmes comptes, les mêmes soldes et le même format. Il suffisait d'observer le réseau, de récupérer une transaction signée et de la soumettre telle quelle à un nœud de l'autre chaîne. L'attaquant n'avait besoin d'aucune clé privée. La victime, elle, subissait un transfert qu'elle n'avait jamais voulu, portant sa propre signature.

## La démonstration

Plutôt que de décrire le mécanisme, je l'ai reconstruit. J'ai réimplémenté la signature d'une transaction Ethereum depuis la clé privée, en reprenant la courbe secp256k1, la sérialisation RLP et l'empreinte Keccak-256, sans passer par une bibliothèque qui ferait le travail à ma place.

Le premier scénario reproduit l'ancien format. La transaction tient en six champs, et rien dans ce qui est signé ne dit à quel réseau elle est destinée.

```python
tx = [nonce, gas_price, gas_limit, to, value, data]
hash_legacy = keccak(rlp.encode(tx))
signature = private_key.sign_msg_hash(hash_legacy)
```

Soumise à deux contextes de chaîne différents, cette signature retourne dans les deux cas l'expéditeur légitime. Le rejeu fonctionne.

Le second applique l'EIP-155, la correction adoptée en 2016. L'identifiant du réseau entre dans l'empreinte signée, qui passe de six à neuf éléments, et la composante `v` de la signature suit une nouvelle formule.

```python
tx = [nonce, gas_price, gas_limit, to, value, data, chain_id, 0, 0]
hash_eip155 = keccak(rlp.encode(tx))
v = parite + 2 * chain_id + 35
```

Les six champs fonctionnels n'ont pas bougé, et pourtant l'empreinte à signer n'est plus la même.

```text
Hash legacy  (6 champs)       : 0xf9e36c28c8cb35ad...52a51cd2713
Hash EIP-155 (9 champs, id=1) : 0xdaf5a779ae972f97...db92e4c8e53
```

Du côté du nœud qui reçoit la transaction, la vérification inverse la formule. Pour une signature produite sur le réseau principal et rejouée sur Ethereum Classic, le calcul donne une parité qui ne vaut ni zéro ni un, ce qui est impossible. Le rejet est immédiat, sans même avoir à tenter la récupération de l'expéditeur.

```python
parite = v - 35 - 2 * chain_id
if parite not in (0, 1):
    return None  # signature malformée pour ce réseau
```

Pour vérifier que mon implémentation était juste et pas seulement cohérente avec elle-même, j'ai comparé mes valeurs à celles publiées dans la spécification officielle de l'EIP-155, puis à celles produites par une bibliothèque de référence. Les trois composantes de la signature correspondent exactement.

L'environnement reste simulé, sans propagation réseau ni frais de transaction, et la démonstration porte sur une transaction unique.

## Ce que ça change, et ce que ça ne règle pas

Le compteur de transactions et l'identifiant de chaîne, ensemble, neutralisent les formes classiques du rejeu. Mais cette protection ne s'étend pas aux signatures hors chaîne des contrats, et les ponts entre chaînes restent un point de fragilité dont la qualité varie fortement d'un protocole à l'autre.

Au-delà, les défenses existantes se combinent. Les audits, dont le cas Euler montre les limites, complétés par des concours d'audit ouverts. Les délais obligatoires entre la décision d'une opération sensible et son exécution, qui laissent le temps d'observer. Les coupe-circuits qui suspendent un protocole quand un seuil est franchi, et dont toute la difficulté tient au calibrage. Enfin la surveillance en temps réel, les assurances décentralisées, et l'arrivée des cadres réglementaires comme MiCA en Europe.

Trois chantiers restent ouverts. La standardisation des protections sur les ponts entre chaînes, à l'image de ce que l'EIP-155 a fait pour les transactions natives. La sécurité des oracles, au moment où des centaines de milliards d'actifs réels dépendront de la fiabilité de données extérieures. Et la transition post-quantique, qui devra être menée avant que le problème ne se pose, pour des protocoles déployés aujourd'hui sur des actifs de longue durée.

## Le reste de mon parcours en sécurité

Ce travail a été mené dans le cours Advanced Security de l'Université de Genève. J'ai également suivi le module de gestion des risques, cycle de vie de l'information et hacking éthique, et je m'entraîne régulièrement sur TryHackMe, principalement avec nmap et Wireshark.
