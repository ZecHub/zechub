<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Sapling

Sapling a été activé sur le mainnet de Zcash au bloc 419,200 (29 octobre 2018, 02:15 UTC).

> **Contexte historique.** Cette page décrit Sapling tel qu’il était lors de son activation, le 29 octobre 2018. Des mises à niveau ultérieures du réseau ont pu modifier ces règles. Pour connaître l’état actuel, consultez la page [Network Upgrades](/start-here/network-upgrades).

Sapling était la deuxième mise à niveau majeure du réseau Zcash, activée à l’occasion du deuxième anniversaire de Zcash. Il s’agissait d’un hard fork de consensus qui a remanié la manière de construire les transactions protégées (privées). Son déploiement est défini par ZIP 205, les nouvelles règles de signature des transactions par ZIP 243, et les deux s’appuient sur ZIP 200, le mécanisme de mise à niveau du réseau. Tous les détails figurent dans la spécification du protocole Zcash. Electric Coin Company a créé cette mise à niveau et publié la première version qui la prenait en charge, zcashd 2.0.0, en août 2018. Sur la chaîne, le réseau identifie les règles de Sapling à l’aide de son identifiant de branche de consensus.

## En bref

| | |
|---|---|
| **Activation** | Bloc 419,200 du mainnet, 29 octobre 2018, 02:15 UTC |
| **Autre nom** | Mise à niveau du réseau 2, deuxième mise à niveau du réseau de Zcash |
| **Déployée par** | [ZIP 205](https://zips.z.cash/zip-0205), et [ZIP 243](https://zips.z.cash/zip-0243) pour les signatures des transactions ; publiée dans zcashd 2.0.0 (août 2018) |
| **Identifiant de branche de consensus** | 76b809bb |
| **Principaux changements** | Circuits Spend et Output, adresses diversifiées, clés pour lecture seule, preuve séparée de la signature |
| **Coût par transaction protégée** | Quelques secondes et environ 40 Mo de mémoire, selon Electric Coin Company |
| **Configuration de confiance** | Cérémonie multipartite en 2 phases (Powers of Tau, puis le MPC Sapling) |

## Pourquoi c’est important

Avant Sapling, effectuer un paiement véritablement privé impliquait d’attendre plusieurs minutes, le temps que votre ordinateur utilise des gigaoctets de mémoire pour construire la preuve. C’était trop lent et trop exigeant pour la plupart des gens ; de nombreux utilisateurs, exchanges et commerces ont donc évité les transactions protégées et envoyé plutôt des ZEC en clair. Sapling a ramené le travail à quelques secondes et à environ 40 mégaoctets de mémoire. C’est ce changement qui a rendu les transactions protégées de ZEC utilisables au quotidien, sur des téléphones ordinaires et des portefeuilles matériels.

## Analogie visuelle

Sprout était un coursier privé qui traversait le pays à pied pour livrer chaque lettre — parfaitement privé, mais lent et épuisant. Sapling a transformé ce même coursier en cycliste avec un sac à dos léger : toujours privé, mais assez rapide pour les livraisons quotidiennes. Et les nouvelles clés pour lecture seule, c’est comme offrir à un auditeur une fenêtre transparente sur le registre du coursier sans jamais lui remettre les clés de la cargaison.


## Ce qui a changé

Le cœur de Sapling est une méthode plus rapide pour construire la preuve à divulgation nulle de connaissance qui protège la confidentialité d’une transaction protégée. La conception originale de Sprout reposait sur un seul circuit de preuve (le circuit JoinSplit), lent et gourmand en mémoire. Sapling l’a remplacé par deux circuits conçus spécialement, Spend et Output, décrits dans la spécification du protocole Zcash. Le coût a ainsi fortement diminué. Selon Electric Coin Company, une transaction protégée peut être construite en quelques secondes seulement avec environ 40 mégaoctets de mémoire. La référence de Sprout avant Sapling était bien plus exigeante, de l’ordre de plusieurs minutes et de plusieurs gigaoctets de mémoire (les chiffres du côté de Sprout sont approximatifs, et cette page n’en donne pas la source exacte).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Nouvelles clés

Sapling a également introduit un nouvel ensemble d’adresses et de clés protégées. Une seule clé peut générer de nombreuses adresses diversifiées, c’est-à-dire des adresses de paiement distinctes qu’un observateur extérieur ne peut pas relier entre elles. Sapling a également ajouté des clés pour lecture seule : une Full Viewing Key ou une Incoming Viewing Key permet de partager la possibilité de consulter les détails des transactions d’un portefeuille sans donner la possibilité d’en dépenser les fonds. C’est utile pour un audit, la comptabilité ou simplement pour prouver qu’un paiement a été effectué.

Un changement connexe a séparé, dans Sapling, la création de la preuve de la signature de la transaction. L’appareil qui construit la preuve à divulgation nulle de connaissance n’a plus besoin d’être celui qui détient l’autorisation de dépense. Cette séparation permet à un portefeuille matériel de garder votre clé de dépense isolée, tandis qu’un autre appareil effectue le travail de preuve, plus exigeant.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## La configuration de confiance

Les circuits de Sapling s’appuient sur un ensemble de paramètres publics qui devaient être générés avec soin. Si une seule partie les avait produits et avait conservé les données secrètes restantes (le « déchet toxique »), elle aurait pu falsifier des preuves. Pour éviter cela, les paramètres ont été générés lors d’une cérémonie multipartite en 2 phases. La phase 1, appelée Powers of Tau, était indépendante des circuits : elle n’était pas liée aux circuits spécifiques de Sapling. La phase 2, le MPC Sapling, était spécifique aux circuits. Chaque phase reste sécurisée tant qu’au moins une personne participante a été honnête et a détruit son déchet toxique ; la cérémonie n’échoue donc que si toutes les personnes participantes conspirent.

## Comment la mise à niveau a été activée

Sapling a suivi Overwinter, la mise à niveau de juin 2018 qui a préparé le mécanisme de mise à niveau du réseau. Electric Coin Company a défini la hauteur d’activation sur le mainnet dans zcashd 2.0.0, publiée en août 2018, et le réseau est passé aux règles de Sapling lorsque le bloc 419,200 a été miné. Sur la chaîne, cet instant est marqué par l’identifiant de branche de consensus Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Erreurs courantes

- **Penser que les paiements protégés ont toujours été utilisables.** Avant Sapling, la construction des preuves prenait plusieurs minutes et nécessitait des gigaoctets de mémoire ; la plupart des utilisateurs, des exchanges et des commerces évitaient donc complètement les transactions protégées.
- **Confondre les adresses de Sapling avec celles de Sprout.** Sapling a introduit ses propres types d’adresses et de clés (ainsi que les adresses diversifiées et les clés pour lecture seule) ; les clés de Sprout ne sont pas compatibles avec les adresses de Sapling.
- **Croire que la configuration de confiance était « le secret d’une entreprise ».** Il s’agissait d’une cérémonie multipartite : les preuves n’auraient pu être falsifiées que si toutes les personnes participantes avaient conspiré.
- **Penser que Sapling a modifié l’émission ou les soldes.** Cette mise à niveau a changé la manière de construire les transactions protégées — aucun montant de ZEC n’a été affecté.
- **Penser que la preuve et la signature doivent être effectuées sur le même appareil.** La séparation introduite par Sapling permet précisément aux portefeuilles matériels de garder les clés de dépense isolées, tandis qu’un autre appareil construit les preuves.


## Ce qui a suivi

Deux mises à niveau ultérieures ont modifié les pools protégés autour de Sapling :

- **Canopy (18 novembre 2020)** a empêché l’ajout de nouvelles valeurs à l’ancien pool Sprout. Voir [Canopy](/zcash-tech/canopy).
- **NU5 (31 mai 2022)** a ajouté le pool Orchard, qui ne nécessite aucune configuration de confiance, ainsi que les adresses unifiées pouvant contenir des récepteurs Sapling et Orchard. Voir [NU5](/zcash-tech/nu5).

La page [Halo](/zcash-tech/halo) présente le système de preuve utilisé par Orchard.

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Transaction protégée | Une transaction privée de Zcash qui masque l’expéditeur, le destinataire et le montant. |
| Sprout | Le protocole protégé d’origine avec lequel Zcash a été lancé, plus lent et plus exigeant que Sapling. |
| Circuits Spend et Output | Les deux nouveaux circuits de preuve de Sapling qui ont remplacé l’unique circuit JoinSplit de Sprout. |
| Adresse diversifiée | L’une des nombreuses adresses de paiement impossibles à relier que vous pouvez générer à partir d’une seule clé. |
| Viewing Key | Une clé qui permet à quelqu’un de consulter les transactions d’un portefeuille sans pouvoir en dépenser les fonds. |
| Identifiant de branche de consensus | Un code court qui indique au réseau les règles de quelle mise à niveau une transaction suit. |

## Questions fréquentes

<FaqItem q="Did Sapling change how much ZEC I own?">

Non. Sapling a modifié la manière de construire les transactions protégées, et non la quantité de ZEC détenue par qui que ce soit ni l’offre totale. Votre solde n’a pas été affecté.

</FaqItem>

<FaqItem q="Is my ZEC still private after Sapling?">

Oui, et il est plus facile à utiliser. Sapling a préservé la forte confidentialité des transactions protégées tout en les rendant suffisamment rapides et peu coûteuses pour être réellement utilisées. Les fonds protégés restent masqués de la même manière.

</FaqItem>

<FaqItem q="Do I have to do anything?">

Aucune action n’est requise de votre part en tant que détenteur. Sapling était une mise à niveau du réseau adoptée par les logiciels de portefeuille et de nœud. Les portefeuilles modernes prennent déjà en charge les adresses Sapling.

</FaqItem>

<FaqItem q="What is the difference between Sprout and Sapling?">

Sprout était le premier protocole protégé et utilisait un seul circuit de preuve, lent et gourmand en mémoire. Sapling l’a remplacé par les circuits Spend et Output plus rapides, a ajouté les clés pour lecture seule et les adresses diversifiées, et a rendu les transactions protégées assez légères pour les téléphones et les portefeuilles matériels.

</FaqItem>

<FaqItem q="Why do some sources say October 28 and others October 29?">

La hauteur d’activation a été définie à l’avance pour viser le 28 octobre 2018. Le bloc qui a effectivement déclenché le changement, le bloc 419,200, a été miné aux premières heures du 29 octobre UTC. Dans de nombreux fuseaux horaires locaux, il était encore le 28 octobre. Dans les deux cas, il s’agit du même bloc et du même instant.

</FaqItem>

<FaqItem q="What is a viewing key?">

Une clé pour lecture seule vous permet de partager un accès en consultation à un portefeuille protégé. Une personne disposant d’une Full Viewing Key ou d’une Incoming Viewing Key peut consulter les détails des transactions du portefeuille, mais ne peut pas en dépenser les fonds. Consultez [Viewing Keys](/zcash-tech/viewing-keys) pour en savoir plus.

</FaqItem>

## Vérifiez votre compréhension

**Dans le cadre de Sprout, pourquoi tant de personnes évitaient-elles les transactions protégées, et comment Sapling a-t-il résolu le problème ?**

Dans le cadre de Sprout, la construction d’une transaction protégée prenait plusieurs minutes et utilisait des gigaoctets de mémoire ; elle était donc trop lente et trop exigeante pour la plupart des utilisateurs, des exchanges et des commerces. Sapling a introduit des circuits Spend et Output plus rapides, qui ont réduit le travail à quelques secondes et à environ 40 mégaoctets, rendant les transactions protégées utilisables sur les téléphones et les portefeuilles matériels du quotidien.

## Ressources

- - [ZIP 205 : Déploiement de la mise à niveau du réseau Sapling](https://zips.z.cash/zip-0205)
- - [ZIP 243 : Validation de la signature des transactions pour Sapling](https://zips.z.cash/zip-0243)
- - Page de mise à niveau [Zcash Sapling](https://z.cash/upgrade/sapling/)
- - Annonce [Electric Coin Company : Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company : Annonce du MPC Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Voir aussi

- - [Pools protégés](/using-zcash/shielded-pools)
- - [Clés pour lecture seule](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Mises à niveau du réseau](/start-here/network-upgrades)
- - [Portefeuilles](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Pages associées

- [Clés pour lecture seule](./Viewing_Keys.md) — la fonctionnalité de partage pour audit introduite par Sapling
- [Sprout](./Sprout.md) — le protocole protégé d’origine remplacé par Sapling
- [Blossom](./Blossom.md) — la mise à niveau suivante de la série (minage des blocs, pas cryptographie)
- [zk_SNARKS](./zk_SNARKS.md) — la technologie à divulgation nulle de connaissance utilisée par les circuits

---

Série : index des [Network Upgrades](/start-here/network-upgrades) · Précédent : [Overwinter](/zcash-tech/overwinter) · Suivant : [Blossom](/zcash-tech/blossom)
