<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Synchronisation du portefeuille

> La synchronisation permet à un portefeuille de retrouver ses propres fonds protégés. Elle est lente, car Zcash ne peut pas demander à un serveur de chercher à sa place : chaque portefeuille doit donc effectuer une partie du travail lui-même.

## En bref

- Un serveur ne peut pas consulter le solde protégé comme il le ferait pour Bitcoin, car les transactions protégées en masquent les détails.
- Les portefeuilles légers téléchargent de petits blocs compacts depuis un serveur tel que lightwalletd et déchiffrent localement les données pertinentes à l’aide de leurs clés.
- Le déchiffrement et le traitement de ces blocs prennent du temps. Les portefeuilles utilisent donc des stratégies plus rapides pour vous permettre de dépenser plus tôt.
- La plupart de ces stratégies échangent de la mémoire ou de la puissance de traitement supplémentaires contre de la vitesse.

## Pourquoi la synchronisation est difficile

Zcash utilise des preuves à divulgation nulle de connaissance pour cacher les détails des transactions aux personnes extérieures. Imaginez que la chaîne soit une immense salle de courrier remplie de boîtes verrouillées. Avec une monnaie transparente, le préposé peut lire les étiquettes et vous dire quelles boîtes sont à vous. Avec Zcash, les étiquettes sont cachées : votre portefeuille doit donc prendre vos clés et essayer discrètement d’ouvrir les boîtes lui-même.

Un portefeuille léger ne stocke pas l’intégralité de la blockchain. Il s’appuie sur un serveur, mais celui-ci ne peut pas voir les détails des transactions et ne peut donc pas répondre à la question « Quel est mon solde ? ». Zcash gère cette tâche en la répartissant ainsi :

1. **Blocs compacts.** Un serveur tel que lightwalletd récupère les données d’un nœud complet et ne conserve que celles dont un portefeuille a besoin pour repérer ses transactions. Ces blocs compacts sont beaucoup plus petits que les blocs complets.
2. **Déchiffrement local.** Le portefeuille télécharge les blocs compacts et essaie de déchiffrer chaque sortie protégée à l’aide de ses propres clés. Les sorties déchiffrées correspondent à ses paiements. Il s’agit d’un déchiffrement par essais.
3. **Tenue de comptes locale.** Pour dépenser une note, le portefeuille conserve également un témoin, une preuve que la note figure dans l’arbre d’engagements. La mise à jour des témoins fait partie du travail de synchronisation.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="A Merkle tree: eight transactions are hashed individually, then in pairs, up to a single root hash" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Même les blocs compacts prennent du temps à traiter, surtout lorsqu’ils contiennent de nombreuses transactions. Chaque méthode ci-dessous propose une façon différente de réduire cette attente. Consultez la page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) pour en savoir plus sur les serveurs.

## Comparaison des approches

| Approche | Principe | Où elle apparaît | Statut |
|---|---|---|---|
| Parcours non linéaire et dépenses avant synchronisation | Parcourir en priorité les plages susceptibles de contenir des notes dépensables | SDK Zcash Android (fonctionnalité instable), synchronisation Zingo [Pepper](/zcash-tech/pepper-sync) | Pepper Sync est publié ; la fonctionnalité du SDK était encore en développement dans son fichier README |
| Slipstream | Récupération parallèle des blocs, arbre d’engagements clairsemé et persistance différée | Publié par Znewco, l’entreprise à l’origine de Zodl (AGPL-3.0) | Publié ; les benchmarks sont autodéclarés |
| Warp Sync | Réimplémentation du déchiffrement par essais, mises à jour des témoins moins coûteuses et filtre antipourriel côté serveur | Ywallet et Zkool (« Warp Sync 2 ») | Ywallet n’est plus maintenu ; les affirmations de Zkool lui sont propres |
| Blaze Sync | Parcourir les blocs à rebours depuis le plus récent et exécuter les étapes de synchronisation en parallèle | Zecwallet | Historique : son responsable de maintenance a pris du recul en 2022 |
| DAGSync | Suivre la chaîne de dépenses à partir des notes connues jusqu’aux notes actuellement non dépensées | Proposition de Jack Grigg (str4d), juillet 2022 | Proposition ; la mise en production n’est pas confirmée |
| Récupération à l’aveugle | Récupérer uniquement ses propres données en cachant la requête | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Recherche |

## Dépenses avant synchronisation et parcours non linéaire

La dépense avant synchronisation vous permet de dépenser vos fonds peu après l’ouverture du portefeuille, sans attendre la fin d’une synchronisation complète. Elle repose sur le parcours non linéaire des blocs. Au lieu de traiter la chaîne du plus ancien bloc au plus récent, le portefeuille parcourt plusieurs plages, généralement en recherchant les transactions récentes pendant que les blocs plus anciens sont encore en cours de téléchargement. S’il trouve une note récente non dépensée, celle-ci devient immédiatement dépensable. Cette méthode nécessite un peu plus de mémoire et de puissance de traitement.

Le fichier README du SDK Zcash Android répertorie un algorithme « Spend-before-Sync » parmi ses fonctionnalités instables. Il indique que son processeur de blocs compacts traite les blocs du serveur lightwalletd dans un ordre non linéaire et que la fonctionnalité est encore en développement. Le même fichier README comporte un avis de fin de prise en charge qui indique que la version 4.0.0 sera la dernière du SDK. Vérifiez donc quel SDK utilise votre portefeuille.

La synchronisation Zingo [Pepper](/zcash-tech/pepper-sync) est une implémentation publiée de cette idée. Sa bibliothèque attribue une priorité aux plages de blocs et parcourt d’abord celles qui ont la priorité la plus élevée. Vous pouvez également suspendre et reprendre le processus.

## Slipstream

Slipstream est un moteur de synchronisation open source pour les portefeuilles légers Zcash, écrit en Rust et maintenu par Znewco, Inc. (Zcash Open Development Lab) au sein de l’organisation zodl-inc sur GitHub. Il laisse la cryptographie et la logique du portefeuille aux bibliothèques librustzcash non modifiées et se charge de l’orchestration : récupération parallèle des blocs, arbre d’engagements clairsemé, persistance différée, suivi de la tête de chaîne et règles de transport Tor. Son fichier README indique qu’il produit la même base de données de portefeuille que la méthode de référence.

Le fichier README présente des benchmarks effectués avec un portefeuille sur quatre appareils. Sur un MacBook Pro équipé d’une puce M4, il indique une synchronisation d’environ 20 secondes, contre 22 minutes et 30 secondes pour le SDK de référence. Sur un iPad de 2016, elle prend 4 minutes et 43 secondes, contre 1 heure et 4 minutes. Il s’agit des propres mesures du projet, et non de tests indépendants ; les résultats dépendent du portefeuille et de l’appareil. Le projet est sous licence AGPL-3.0-only, et des licences commerciales sont disponibles.

Par ailleurs, une newsletter ZecHub du 25 juin 2026 indiquait que Zodl 3.6.0 synchronise les nouveaux portefeuilles à partir de la tête actuelle de la chaîne et évite les parcours inutiles.

## Warp Sync

Warp est un moteur de synchronisation conçu par Hanh, développeur de Ywallet. Il a été annoncé en accès anticipé sur le forum communautaire Zcash le 6 septembre 2024 pour remplacer le moteur de Ywallet. Selon ces publications, il réimplémente le déchiffrement par essais, cesse d’envoyer et de hacher des engagements de notes indésirables uniquement pour mettre à jour les témoins, et utilise un filtre antipourriel côté serveur qui écarte les transactions comportant plus de 32 sorties. Il divise également les plages de blocs les plus longues en sections plus petites.

Dans son propre test, l’auteur a synchronisé un portefeuille depuis l’activation de Sapling en environ 5 minutes sur un Mac Air M1 avec un serveur local, contre 1 heure et 26 minutes sans le filtre antipourriel. Un utilisateur du forum a indiqué avoir obtenu un résultat d’environ 8 minutes sur un Intel i7 avec un serveur distant. Lors de ce test, le filtre a également écarté par erreur 7 transactions, ce qui illustre le compromis lié au filtrage. Ces chiffres proviennent du développeur et d’un utilisateur, et non d’un benchmark indépendant. Consultez [le fil de discussion du forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) et [Warp Sync](https://ywallet.app/warp/).

> Ywallet n’est plus maintenu et ne sera pas mis à jour pour Ironwood ; ce n’est donc pas un portefeuille à installer aujourd’hui. Son successeur est Zkool, qui se présente comme le successeur de Ywallet et indique se synchroniser avec « Warp Sync 2 ». Cette affirmation sur sa vitesse vient de ses développeurs.

## Blaze Sync

Développé par l’équipe de Zecwallet, Blaze Sync parcourait la blockchain à rebours, en commençant par le bloc le plus récent. Le portefeuille pouvait ainsi trouver les notes dépensées avant les notes reçues et rendre les notes non dépensées disponibles sans attendre la fin de la synchronisation complète. La méthode dissociait également les étapes de synchronisation (téléchargement des blocs, déchiffrement par essais et mise à jour des témoins) et les exécutait en parallèle, au prix d’une consommation accrue de mémoire et de ressources processeur. Cette méthode appartient au passé : en mai 2022, le responsable de maintenance de Zecwallet a annoncé qu’il prenait du recul et que le portefeuille serait obsolète dans les six mois suivants en l’absence d’une nouvelle équipe ([fil de discussion du forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Une version dérivée communautaire a été créée au sein de l’organisation zingolabs en juin 2022.

## DAGSync

DAGSync est un algorithme de synchronisation de portefeuille proposé par Jack Grigg (str4d) le 20 juillet 2022. Les transactions d’un portefeuille forment un graphe orienté acyclique (DAG) : les fonds circulent des transactions sources vers les dépenses, puis vers les notes non dépensées. Au lieu de parcourir la chaîne de façon linéaire, DAGSync suit cette chaîne de dépenses, depuis les notes connues jusqu’aux notes actuellement non dépensées du portefeuille, en utilisant un déchiffrement ciblé. L’objectif est de fournir plus rapidement une limite inférieure du solde disponible, puis de déterminer le solde complet par la suite. Lors de la publication, l’article indiquait que l’équipe principale de ECC travaillait à son implémentation dans les bibliothèques Zcash Rust. L’article ne précise pas si cette fonctionnalité a été mise en production, et cette page n’a pas pu le confirmer. Consultez [l’article original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="A directed acyclic graph with five nodes, a to e, where arrows only point forward and never return to a node" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Les blocs de 25 secondes ralentissent-ils la synchronisation ?

NU7 a réduit la durée cible des blocs de 75 à 25 secondes : les portefeuilles voient donc trois fois plus de blocs. Un benchmark communautaire publié pour la proposition des blocs de 25 secondes a mesuré la durée du parcours dans le SDK Swift de Zodl (v0.18.1-beta), sur un simulateur d’iPhone 17 et à l’aide d’un lightwalletd simulé contenant de vraies transactions du réseau principal. À nombre identique d’actions Orchard, le triplement du nombre de blocs a ajouté environ 18 millisecondes (environ 2 %) à la durée du parcours. L’auteur en a conclu que le coût du parcours dépend du nombre d’actions plutôt que du nombre de blocs. L’auteur a coécrit la proposition, effectué ses tests sur un simulateur plutôt que sur un appareil réel et n’a pas mesuré la durée du téléchargement. Il s’agit donc d’un résultat limité ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Au-delà de l’accélération du parcours

Même un parcours plus rapide signifie que le portefeuille doit traiter beaucoup de données. Deux axes de recherche visent à éviter ce traitement.

- **Récupération à l’aveugle.** Le Zcash Foundation a étudié [la récupération de messages à l’aveugle (OMR)](https://zfnd.org/oblivious-message-retrieval/) pour déterminer si cette approche pourrait résoudre les récents problèmes de performances rencontrés par les utilisateurs de portefeuilles. La [récupération privée d’informations](/zcash-tech/private-information-retrieval) permet à un portefeuille de récupérer un élément sans que le serveur sache lequel.
- **Déplacer les détails des paiements hors chaîne.** [Le projet Tachyon](/zcash-tech/project-tachyon) est une proposition visant à ne plus utiliser la blockchain pour transmettre les secrets de paiement, ce qui éviterait aux portefeuilles d’effectuer un déchiffrement par essais. Il n’est pas en service.

L’article de Zcash Security sur la [messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) présente le même problème. Certains portefeuilles téléchargent également toutes les données de mémo, à l’exception de celles associées à une adresse, ce qui améliore la confidentialité au prix d’une consommation accrue de ressources.

## Erreurs fréquentes

- **Supposer que le serveur connaît votre solde.** Il ne fait que transmettre des blocs compacts. Votre portefeuille les déchiffre et les interprète localement à l’aide de vos propres clés.
- **Arrêter la synchronisation trop tôt.** Certaines méthodes rendent les fonds récents dépensables avant la fin de la synchronisation, mais l’historique plus ancien et les notes peuvent toujours être en cours de traitement.
- **Comparer la synchronisation Zcash à celle d’une chaîne transparente.** La lenteur peut être le prix à payer pour préserver la confidentialité. Le portefeuille effectue un travail qu’un serveur de monnaie publique réaliserait en consultant ouvertement votre compte.

## Questions fréquentes

<FaqItem q="Why does my wallet take so long to sync?">

Le portefeuille doit essayer de déchiffrer lui-même les sorties protégées, et la quantité de travail dépend de la taille de la chaîne, pas du nombre de paiements que vous avez reçus. Si votre portefeuille n’a pas été ouvert depuis un certain temps, il a davantage de retard à rattraper.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Non. Le serveur envoie des blocs compacts et ne voit pas quelles sorties sont déchiffrées par votre portefeuille. La page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) explique ce qu’un serveur de portefeuille léger peut tout de même observer.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Oui, dans les portefeuilles qui effectuent un parcours non linéaire, pour les notes que le portefeuille a déjà trouvées. L’historique plus ancien peut toujours être en cours de chargement.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Plusieurs équipes y travaillent et certaines publient des benchmarks, mais ces chiffres proviennent des projets eux-mêmes. Les approches qui évitent complètement le parcours, comme la récupération à l’aveugle et Tachyon, font encore l’objet de recherches ou de propositions et ne sont pas en service.

</FaqItem>

## Pages connexes

- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) - l’infrastructure lightwalletd dont dépendent les portefeuilles légers
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - les clés utilisées par les portefeuilles pour détecter et déchiffrer leurs propres notes
- [Pepper Sync](/zcash-tech/pepper-sync) - le moteur de synchronisation de Zingo, avec un parcours non linéaire
- [Récupération privée d’informations](/zcash-tech/private-information-retrieval) - récupérer des données sans révéler ce que vous avez demandé
- [Le projet Tachyon](/zcash-tech/project-tachyon) - une proposition visant à supprimer le déchiffrement par essais
- [FROST](/zcash-tech/frost) - autorité de signature distribuée pour les ZEC protégés

## Ressources

- [Slipstream sur GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync : des portefeuilles Zcash tenant compte des graphes](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Récupération de messages à l’aveugle](https://zfnd.org/oblivious-message-retrieval/)
- [Une monnaie privée évolutive nécessite une messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
