<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Synchronisation du portefeuille Zcash

> La synchronisation permet à un portefeuille de retrouver ses propres fonds protégés. Elle est lente, car Zcash ne peut pas laisser un serveur faire les recherches ; chaque portefeuille doit donc effectuer une partie du travail lui-même.

## En bref

- Un serveur ne peut pas consulter un solde protégé comme il le ferait pour Bitcoin, car les transactions protégées en masquent les détails.
- Les portefeuilles légers téléchargent de petits blocs compacts depuis un serveur tel que lightwalletd, puis déchiffrent localement les données pertinentes avec leurs clés.
- Le déchiffrement et le traitement de ces blocs prennent du temps ; les portefeuilles utilisent donc des stratégies plus rapides pour vous permettre de dépenser plus tôt.
- La plupart de ces stratégies échangent de la mémoire ou de la puissance de calcul supplémentaires contre de la vitesse.

## Pourquoi la synchronisation est difficile

Zcash utilise des preuves à divulgation nulle de connaissance pour cacher les détails des transactions aux personnes extérieures. Imaginez la chaîne comme une immense salle de tri remplie de boîtes verrouillées. Avec une monnaie transparente, le préposé peut lire les étiquettes et vous indiquer quelles boîtes vous appartiennent. Avec Zcash, les étiquettes sont cachées ; votre portefeuille doit donc prendre vos clés et essayer discrètement les boîtes lui-même.

Un portefeuille léger ne stocke pas l’intégralité de la blockchain. Il s’appuie sur un serveur, mais celui-ci ne peut pas voir les détails des transactions et ne peut donc pas répondre à la question « quel est mon solde ? ». Zcash répartit le travail de la façon suivante :

1. **Blocs compacts.** Un serveur tel que lightwalletd récupère les données d’un nœud complet et ne conserve que ce dont un portefeuille a besoin pour repérer ses transactions. Ces blocs compacts sont beaucoup plus petits que les blocs complets.
2. **Déchiffrement local.** Le portefeuille télécharge les blocs compacts et essaie de déchiffrer chaque sortie protégée avec ses propres clés. Les sorties qui sont déchiffrées correspondent à ses paiements. C’est le déchiffrement par essais.
3. **Tenue de compte locale.** Pour dépenser une note, le portefeuille conserve également un témoin, une preuve que la note figure dans l’arbre des engagements. Tenir les témoins à jour fait partie du travail de synchronisation.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un arbre Merkle : huit transactions sont hachées individuellement, puis par paires, jusqu’à obtenir une seule empreinte racine" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Même les blocs compacts prennent du temps à traiter, surtout lorsqu’ils contiennent de nombreuses transactions. Chaque méthode ci-dessous vise à réduire cette attente d’une façon différente. Consultez la page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) pour en savoir plus sur le côté serveur.

## Aperçu des approches

| Approche | Idée principale | Où elle est utilisée | État |
|---|---|---|---|
| Analyse non linéaire et dépense avant synchronisation | Analyser d’abord les plages les plus susceptibles de contenir des notes dépensables | Zcash Android SDK (fonctionnalité instable), la synchronisation Zingo[Pepper](/zcash-tech/pepper-sync) | La synchronisation Pepper est publiée ; la fonctionnalité du SDK était encore en développement dans son fichier README |
| Slipstream | Récupération parallèle des blocs, arbre d’engagements clairsemé et persistance différée | Publié par Znewco, la société à l’origine de Zodl (AGPL-3.0) | Publié ; les benchmarks sont des mesures déclarées par le projet |
| Warp Sync | Réimplémentation du déchiffrement par essais, mises à jour des témoins moins coûteuses et filtre anti-spam côté serveur | Ywallet et Zkool (« Warp Sync 2 ») | Ywallet n’est plus maintenu ; les affirmations de Zkool lui sont propres |
| Blaze Sync | Analyser à rebours depuis le bloc le plus récent et exécuter les étapes de synchronisation en parallèle | Zecwallet | Historique : son mainteneur a pris du recul en 2022 |
| DAGSync | Suivre la chaîne des dépenses depuis les notes connues vers les notes actuellement non dépensées | Proposition de Jack Grigg (str4d), juillet 2022 | Proposition ; la mise en œuvre n’est pas confirmée |
| Récupération oblivieuse | Récupérer uniquement vos propres données sans révéler ce que vous avez demandé | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Recherche |

## Dépense avant synchronisation et analyse non linéaire

La dépense avant synchronisation vous permet de dépenser vos fonds peu après l’ouverture du portefeuille, sans attendre une synchronisation complète. Elle fonctionne en analysant les blocs dans un ordre non linéaire. Au lieu de traiter la chaîne du plus ancien au plus récent, le portefeuille analyse plusieurs plages, généralement à la recherche de transactions récentes pendant que les blocs plus anciens sont encore en cours de téléchargement. S’il trouve une note récente non dépensée, celle-ci devient immédiatement disponible pour dépenser. Le coût est un peu plus de mémoire et de puissance de calcul.

Le fichier README du SDK Zcash Android répertorie un algorithme « Spend-before-Sync » parmi ses fonctionnalités instables. Il indique que son processeur de blocs compacts traite les blocs du serveur lightwalletd dans un ordre non linéaire et que la fonctionnalité est encore en développement. Le même fichier README comporte un avis de fin de support qui indique que la version 4.0.0 sera la dernière du SDK ; vérifiez donc quel SDK votre portefeuille utilise.

La synchronisation Zingo[Pepper](/zcash-tech/pepper-sync) est une mise en œuvre publiée de cette idée. Son crate attribue une priorité aux plages de blocs et analyse d’abord celles qui ont la priorité la plus élevée ; il peut aussi être mis en pause puis repris.

## Slipstream

Slipstream est un moteur de synchronisation open source pour les portefeuilles légers Zcash, écrit en Rust et maintenu par Znewco, Inc. (Zcash Open Development Lab) au sein de l’organisation zodl-inc sur GitHub. Il laisse la cryptographie et la logique du portefeuille aux crates librustzcash non modifiés et s’occupe de l’orchestration : récupération parallèle des blocs, arbre d’engagements clairsemé, persistance différée, suivi de la tête de chaîne et politique de transport Tor. Son fichier README indique qu’il produit la même base de données de portefeuille que le parcours de référence.

Le fichier README présente des benchmarks réalisés avec un portefeuille sur quatre appareils. Sur un MacBook Pro équipé d’une puce M4, il indique une synchronisation en environ 20 secondes, contre 22 minutes et 30 secondes avec le SDK de référence. Sur un iPad de 2016, elle prend 4 minutes et 43 secondes, contre 1 heure et 4 minutes. Ce sont les propres mesures du projet, et non des tests indépendants ; elles dépendent du portefeuille et de l’appareil. Le projet est sous licence AGPL-3.0-only, et des licences commerciales sont disponibles.

Par ailleurs, une newsletter ZecHub du 25 juin 2026 indiquait que Zodl 3.6.0 synchronise les nouveaux portefeuilles à partir de la tête actuelle de la chaîne et évite les analyses inutiles.

## Warp Sync

Warp est un moteur de synchronisation développé par Hanh, développeur de Ywallet. Il a été annoncé en accès anticipé sur le forum communautaire Zcash le 6 septembre 2024 pour remplacer le moteur de Ywallet. Selon ces publications, il réimplémente le déchiffrement par essais, cesse d’envoyer et de hacher des engagements de note indésirables uniquement pour mettre à jour les témoins, et utilise un filtre anti-spam côté serveur qui écarte les transactions comportant plus de 32 sorties. Il divise également les plages de blocs volumineuses en sections plus petites.

Lors de son propre test, l’auteur a synchronisé un portefeuille depuis l’activation de Sapling en environ 5 minutes sur un Mac Air M1 avec un serveur local, contre 1 heure et 26 minutes sans le filtre anti-spam. Un utilisateur du forum a indiqué un temps d’environ 8 minutes sur un Intel i7 avec un serveur distant. Lors de ce test, le filtre a aussi écarté par erreur 7 transactions, ce qui illustre le compromis lié au filtrage. Ces chiffres proviennent du développeur et d’un utilisateur, et non d’un benchmark indépendant. Consultez le [fil de discussion du forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) et [Warp Sync](https://ywallet.app/warp/).

> Ywallet n’est plus maintenu et ne sera pas mis à jour pour Ironwood ; ce n’est donc pas un portefeuille à installer aujourd’hui. Son successeur est Zkool, qui se présente comme le successeur de Ywallet et indique qu’il se synchronise avec « Warp Sync 2 ». Cette affirmation de rapidité vient des développeurs eux-mêmes.

## Blaze Sync

Développé par l’équipe Zecwallet, Blaze Sync analysait la blockchain à rebours, en commençant par le bloc le plus récent. Cela permettait au portefeuille de trouver les notes dépensées avant les notes reçues et de rendre les notes non dépensées disponibles sans attendre la fin de la synchronisation. La méthode dissociait aussi les étapes de synchronisation (téléchargement des blocs, déchiffrement par essais et mise à jour des témoins) et les exécutait en parallèle, au prix d’une consommation accrue de mémoire et de ressources processeur. Cette méthode appartient à l’histoire : en mai 2022, le mainteneur de Zecwallet a annoncé qu’il prenait du recul et que, sans nouvelle équipe, le portefeuille serait abandonné au cours des six mois suivants ([fil de discussion du forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Une version communautaire dérivée a été créée au sein de l’organisation zingolabs en juin 2022.

## DAGSync

DAGSync est un algorithme de synchronisation de portefeuille proposé par Jack Grigg (str4d) le 20 juillet 2022. Les transactions d’un portefeuille forment un graphe orienté acyclique (DAG) : les fonds circulent depuis les transactions sources, passent par les dépenses et aboutissent aux notes non dépensées. Au lieu d’analyser la chaîne de façon linéaire, DAGSync suit cette chaîne de dépenses depuis les notes connues jusqu’aux notes actuellement non dépensées du portefeuille, au moyen d’un déchiffrement ciblé. L’objectif est de fournir plus tôt une borne inférieure du solde disponible pour dépenser et de régler le solde complet plus tard. Au moment de sa publication, l’article indiquait que l’équipe centrale de ECC travaillait à sa mise en œuvre dans les crates Zcash Rust. L’article ne précise pas si l’algorithme a été livré, et cette page n’a pas pu le confirmer. Consultez l’[article original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un graphe orienté acyclique avec cinq nœuds, de a à e, où les flèches vont toujours vers l’avant et ne reviennent jamais vers un nœud" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Les blocs de 25 secondes ralentissent-ils la synchronisation ?

NU7 a réduit la durée cible des blocs de 75 à 25 secondes ; les portefeuilles voient donc trois fois plus de blocs. Un benchmark communautaire publié pour la proposition des blocs de 25 secondes a mesuré le temps d’analyse dans le SDK Swift de Zodl (v0.18.1-beta), sur un simulateur d’iPhone 17, à l’aide d’un lightwalletd simulé contenant de vraies transactions du réseau principal. Avec le même nombre d’actions Orchard, tripler le nombre de blocs a ajouté environ 18 millisecondes (environ 2 %) au temps d’analyse. L’auteur en a conclu que le coût de l’analyse dépend du nombre d’actions plutôt que du nombre de blocs. L’auteur a coécrit la proposition, a effectué le test sur un simulateur et non sur un appareil réel, et n’a pas mesuré le temps de téléchargement ; le résultat reste donc limité ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Au-delà d’une analyse plus rapide

Une analyse plus rapide signifie toujours que le portefeuille traite beaucoup de données. Deux pistes de recherche visent à éviter ce traitement.

- **Récupération oblivieuse.** Le Zcash Foundation a étudié [la récupération oblivieuse de messages (OMR)](https://zfnd.org/oblivious-message-retrieval/) pour déterminer si elle pouvait résoudre les récents problèmes de performances qui touchent les utilisateurs de portefeuilles. La [récupération d’informations privées](/zcash-tech/private-information-retrieval) permet à un portefeuille de récupérer un élément sans que le serveur sache lequel.
- **Déplacer les détails des paiements hors chaîne.** [Le projet Tachyon](/zcash-tech/project-tachyon) propose de ne plus utiliser la blockchain pour transmettre les secrets de paiement ; les portefeuilles n’auraient donc plus besoin de déchiffrer les sorties par essais. Ce projet n’est pas encore en service.

La publication de Zcash Security sur [la messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) présente le même problème. Certains portefeuilles téléchargent aussi toutes les données de mémo, à l’exception de celles qui appartiennent à une adresse, ce qui améliore la confidentialité au prix de ressources supplémentaires.

## Erreurs fréquentes

- **Supposer que le serveur connaît votre solde.** Il ne fait que transmettre des blocs compacts. Votre portefeuille les déchiffre et les interprète localement avec vos propres clés.
- **Arrêter la synchronisation trop tôt.** Certaines méthodes rendent les fonds récents disponibles pour dépenser avant la fin de la synchronisation, mais l’historique plus ancien et les notes peuvent encore être en cours de traitement.
- **Comparer la synchronisation Zcash à celle d’une chaîne transparente.** Un parcours plus lent peut être le prix à payer pour préserver la confidentialité. Le portefeuille effectue un travail qu’un serveur de monnaie publique ferait en lisant ouvertement votre compte.

## Questions fréquentes

<FaqItem q="Why does my wallet take so long to sync?">

Le portefeuille doit essayer de déchiffrer lui-même les sorties protégées, et le travail dépend de la taille de la chaîne, pas du nombre de paiements que vous avez reçus. Un portefeuille resté fermé pendant un certain temps a davantage de retard à rattraper.

</FaqItem>

<FaqItem q="Does the server learn my balance when I sync?">

Non. Le serveur envoie des blocs compacts et ne voit pas quelles sorties sont déchiffrées pour vous. La page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) explique ce qu’un serveur de portefeuille léger peut encore observer.

</FaqItem>

<FaqItem q="Can I spend before the sync finishes?">

Dans les portefeuilles qui analysent les blocs dans un ordre non linéaire, oui, pour les notes que le portefeuille a déjà trouvées. L’historique plus ancien peut encore être en cours de chargement.

</FaqItem>

<FaqItem q="Will syncing get faster?">

Plusieurs équipes y travaillent, et certaines publient des benchmarks, mais ces chiffres proviennent des projets eux-mêmes. Les approches qui évitent entièrement l’analyse, comme la récupération oblivieuse et Tachyon, relèvent de la recherche ou de propositions et ne sont pas encore en service.

</FaqItem>

## Pages associées

- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) - l’infrastructure lightwalletd sur laquelle s’appuient les portefeuilles légers
- [Clés de visualisation](/zcash-tech/viewing-keys) - les clés utilisées par les portefeuilles pour détecter et déchiffrer leurs propres notes
- [Pepper](/zcash-tech/pepper-sync) - le moteur de synchronisation de Zingo, avec analyse non linéaire
- [Récupération d’informations privées](/zcash-tech/private-information-retrieval) - récupérer des données sans révéler ce que vous avez demandé
- [Le projet Tachyon](/zcash-tech/project-tachyon) - une proposition visant à éliminer le déchiffrement par essais
- [Hauteur de naissance du portefeuille](/using-zcash/wallet-birthday-height) - le bloc à partir duquel un portefeuille commence l’analyse lors de sa restauration
- [FROST](/zcash-tech/frost) - autorité de signature distribuée pour les ZEC protégés

## Ressources

- [Slipstream sur GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync : portefeuilles Zcash](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/) conscients des graphes
- [Récupération oblivieuse de messages](https://zfnd.org/oblivious-message-retrieval/)
- [Une monnaie privée évolutive nécessite une messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
