<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Zcash_Wallet_Syncing.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Synchronisation du portefeuille

> La synchronisation permet à un portefeuille de retrouver ses propres fonds protégés. Elle est lente, car Zcash ne peut pas laisser un serveur effectuer les recherches : chaque portefeuille doit en faire une partie lui-même.

## En bref

- Un serveur ne peut pas rechercher un solde protégé comme il le peut pour Bitcoin, car les transactions protégées en masquent les détails.
- Les portefeuilles légers téléchargent de petits blocs compacts depuis un serveur comme lightwalletd, puis déchiffrent localement les données pertinentes à l’aide de leurs clés.
- Le déchiffrement et le traitement de ces blocs prennent du temps. Les portefeuilles utilisent donc des stratégies plus rapides pour vous permettre de dépenser plus tôt.
- La plupart de ces stratégies échangent de la mémoire ou de la puissance de traitement contre de la vitesse.

## Pourquoi la synchronisation est difficile

Zcash utilise des preuves à divulgation nulle de connaissance pour masquer les détails des transactions aux personnes extérieures. Imaginez la chaîne comme une immense salle de tri remplie de boîtes verrouillées. Avec une monnaie transparente, l’employé peut lire les étiquettes et vous indiquer quelles boîtes vous appartiennent. Avec Zcash, les étiquettes sont cachées : votre portefeuille doit donc prendre ses clés et essayer discrètement les boîtes lui-même.

Un portefeuille léger ne stocke pas la blockchain complète. Il s’appuie sur un serveur, mais celui-ci ne peut pas voir les détails des transactions et ne peut donc pas répondre à la question « Quel est mon solde ? ». Zcash répartit le travail comme suit :

1. **Blocs compacts.** Un serveur comme lightwalletd prend les données d’un nœud complet et ne conserve que ce dont un portefeuille a besoin pour identifier ses transactions. Ces blocs compacts sont beaucoup plus petits que les blocs complets.
2. **Déchiffrement local.** Le portefeuille télécharge les blocs compacts et essaie de déchiffrer chaque sortie protégée avec ses propres clés. Les sorties déchiffrées correspondent à ses paiements. C’est le déchiffrement par essais.
3. **Tenue de comptes locale.** Pour dépenser une note, le portefeuille conserve aussi un témoin, une preuve que la note figure dans l’arbre des engagements. La mise à jour des témoins fait partie du travail de synchronisation.

<div className="my-5 mx-auto" style={{ maxWidth: 640 }}><img src="/content-images/wallet-sync-merkle-tree.svg" alt="Un arbre Merkle : huit transactions sont hachées individuellement, puis par paires, jusqu’à obtenir une seule empreinte racine" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

Même les blocs compacts prennent du temps à traiter, surtout lorsqu’ils contiennent de nombreuses transactions. Chaque méthode ci-dessous est une façon différente de réduire cette attente. Consultez la page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) pour en savoir plus sur les serveurs.

## Comparaison des approches

| Approche | Principe | Où elle apparaît | État |
|---|---|---|---|
| Analyse non linéaire et dépense avant la synchronisation | Analyser d’abord les plages les plus susceptibles de contenir des notes dépensables | Zcash Android SDK (fonctionnalité instable), Zingo de [Pepper Sync](/zcash-tech/pepper-sync) | Pepper Sync est publié ; la fonctionnalité du SDK était encore en développement dans son fichier README |
| Slipstream | Récupération des blocs en parallèle, arbre d’engagements clairsemé et persistance différée | Publié par Znewco, l’entreprise à l’origine de Zodl (AGPL-3.0) | Publié, les mesures de performance sont autodéclarées |
| Warp Sync | Réimplémentation du déchiffrement par essais, mises à jour des témoins moins coûteuses et filtre anti-spam côté serveur | Ywallet et Zkool (« Warp Sync 2 ») | Ywallet n’est plus maintenu ; les affirmations de Zkool lui sont propres |
| Blaze Sync | Analyser à rebours depuis le bloc le plus récent et exécuter les étapes de synchronisation en parallèle | Zecwallet | Historique : son mainteneur s’est retiré en 2022 |
| DAGSync | Suivre la chaîne des dépenses depuis les notes connues jusqu’aux notes non dépensées actuelles | Proposition de Jack Grigg (str4d), juillet 2022 | Proposition ; aucune confirmation de sa mise en œuvre |
| Récupération confidentielle | Récupérer uniquement vos propres données tout en masquant ce que vous avez demandé | [PIR](/zcash-tech/private-information-retrieval), [Tachyon](/zcash-tech/project-tachyon), OMR | Recherche |

## Dépense avant la synchronisation et analyse non linéaire

La dépense avant la synchronisation vous permet de dépenser des fonds peu après l’ouverture du portefeuille, sans attendre une synchronisation complète. Elle fonctionne en analysant les blocs dans un ordre non linéaire. Au lieu de traiter la chaîne du plus ancien au plus récent, le portefeuille analyse plusieurs plages, généralement à la recherche de transactions récentes pendant que les blocs plus anciens continuent de se télécharger. S’il trouve une note récente non dépensée, celle-ci devient immédiatement dépensable. Le coût est une légère hausse de la mémoire et de la puissance de traitement utilisées.

Le fichier README du SDK Zcash Android répertorie un algorithme « Spend-before-Sync » parmi ses fonctionnalités instables, indique que son processeur de blocs compacts traite les blocs du serveur lightwalletd dans un ordre non linéaire et précise que la fonctionnalité est encore en développement. Le même fichier README contient un avis de fin de prise en charge qui indique que la version 4.0.0 est la dernière version du SDK. Vérifiez donc quel SDK votre portefeuille utilise.

Zingo [Pepper Sync](/zcash-tech/pepper-sync) est une mise en œuvre publiée de cette idée. Son paquet attribue une priorité aux plages de blocs et analyse d’abord celles qui ont la priorité la plus élevée. Il peut être mis en pause, puis repris.

## Slipstream

Slipstream est un moteur de synchronisation open source pour les portefeuilles légers Zcash, écrit en Rust et maintenu par Znewco, Inc. (Zcash Open Development Lab) au sein de l’organisation zodl-inc sur GitHub. Il laisse la cryptographie et la logique du portefeuille aux paquets librustzcash non modifiés et gère l’orchestration : récupération des blocs en parallèle, arbre d’engagements clairsemé, persistance différée, suivi de la pointe de la chaîne et politique de transport Tor. Son fichier README indique qu’il produit la même base de données de portefeuille que le chemin de référence.

Le fichier README présente les mesures d’un portefeuille sur quatre appareils. Sur un MacBook Pro doté d’une puce M4, il indique une synchronisation d’environ 20 secondes, contre 22 minutes 30 secondes pour le SDK de référence. Sur un iPad de 2016, il indique 4 minutes 43 secondes, contre 1 heure. Ces mesures viennent du projet lui-même, ne sont pas indépendantes et dépendent du portefeuille et de l’appareil. Le projet est sous licence AGPL-3.0-only ; des licences commerciales sont disponibles.

Par ailleurs, une newsletter ZecHub du 25 juin 2026 indiquait que Zodl 3.6.0 synchronise les nouveaux portefeuilles à partir de la pointe actuelle de la chaîne et évite les analyses inutiles.

## Warp Sync

Warp est un moteur de synchronisation développé par Hanh, développeur de Ywallet, annoncé en accès anticipé sur le forum communautaire Zcash le 6 septembre 2024 pour remplacer le moteur de Ywallet. Selon ces publications, il réimplémente le déchiffrement par essais, cesse d’envoyer et de hacher des engagements de notes indésirables dans le seul but de mettre à jour les témoins, et utilise un filtre anti-spam côté serveur qui écarte les transactions de plus de 32 sorties. Il divise également les plages de blocs volumineuses en sections plus petites.

Lors de son propre test, l’auteur a synchronisé un portefeuille depuis l’activation de Sapling en environ 5 minutes sur un Mac Air M1 avec un serveur local, contre 1 heure 26 minutes sans le filtre anti-spam. Un utilisateur du forum a indiqué avoir mis environ 8 minutes sur un Intel i7 avec un serveur distant. Lors de ce test, le filtre a également écarté à tort 7 transactions, ce qui illustre le compromis lié au filtrage. Ces chiffres proviennent du développeur et d’un utilisateur ; il ne s’agit pas d’une mesure indépendante. Consultez le [fil de discussion du forum](https://forum.zcashcommunity.com/t/warp-the-next-engine-for-ywallet/48722) et [Warp Sync](https://ywallet.app/warp/).

> Ywallet n’est plus maintenu et ne sera pas mis à jour pour Ironwood ; ce n’est donc pas un portefeuille à installer aujourd’hui. Son successeur est Zkool, qui se présente comme le successeur de Ywallet et indique qu’il se synchronise avec « Warp Sync 2 ». Cette affirmation de rapidité vient des développeurs eux-mêmes.

## Blaze Sync

Développé par l’équipe de Zecwallet, Blaze Sync analysait la blockchain à rebours, en commençant par le bloc le plus récent. Le portefeuille pouvait ainsi trouver les notes dépensées avant celles reçues et rendre les notes non dépensées disponibles sans attendre la synchronisation complète. Le moteur séparait aussi les étapes de synchronisation (téléchargement des blocs, déchiffrement par essais et mise à jour des témoins) et les exécutait en parallèle, au prix d’une consommation accrue de mémoire et de processeur en échange de plus de vitesse. Il s’agit d’un projet historique : en mai 2022, le mainteneur de Zecwallet a annoncé qu’il se retirait et que le portefeuille serait abandonné dans les six mois suivants en l’absence d’une nouvelle équipe ([fil de discussion du forum](https://forum.zcashcommunity.com/t/future-of-zecwallet/41681)). Une version communautaire dérivée a été publiée sous l’organisation zingolabs en juin 2022.

## DAGSync

DAGSync est un algorithme de synchronisation de portefeuille proposé par Jack Grigg (str4d) le 20 juillet 2022. Les transactions d’un portefeuille forment un graphe orienté acyclique (DAG) : les fonds circulent des transactions sources, à travers les dépenses, jusqu’aux notes non dépensées. Au lieu d’analyser la chaîne de manière linéaire, DAGSync suit cette chaîne de dépenses depuis les notes connues jusqu’aux notes actuellement non dépensées du portefeuille, au moyen d’un déchiffrement ciblé. L’objectif est de fournir plus tôt une borne inférieure dépensable du solde, puis d’établir le solde complet plus tard. Au moment de sa publication, l’article indiquait que l’équipe principale de ECC travaillait à sa mise en œuvre dans les paquets Zcash Rust. L’article ne précise pas si l’algorithme a été mis en œuvre, et cette page n’a pas pu le confirmer. Consultez l’[article original](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/).

<div className="my-5 mx-auto" style={{ maxWidth: 380 }}><img src="/content-images/wallet-sync-dag.svg" alt="Un graphe orienté acyclique de cinq nœuds, de a à e, où les flèches vont uniquement vers l’avant et ne reviennent jamais vers un nœud" className="h-auto w-full rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-700" /></div>

## Les blocs de 25 secondes ralentissent-ils la synchronisation ?

NU7 a réduit le temps de bloc cible de 75 à 25 secondes : les portefeuilles voient donc trois fois plus de blocs. Une mesure communautaire publiée pour la proposition des blocs de 25 secondes a évalué le temps d’analyse avec le SDK Swift de Zodl (v0.18.1-beta), dans un simulateur d’iPhone 17, à l’aide d’un lightwalletd simulé contenant de vraies transactions du réseau principal. Avec le même nombre d’actions Orchard, tripler le nombre de blocs a ajouté environ 18 millisecondes (environ 2 %) au temps d’analyse. L’auteur en a conclu que le coût de l’analyse dépend du nombre d’actions plutôt que du nombre de blocs. L’auteur a coécrit la proposition et effectué les tests dans un simulateur, pas sur un appareil réel ; le temps de téléchargement n’a pas été mesuré. Il faut donc considérer ce résultat comme limité ([HackMD](https://hackmd.io/@FK8-oLpkSJ6U-VQEemQY7A/HkqDYuy2bg)).

## Au-delà de l’accélération de l’analyse

Une analyse plus rapide signifie toujours que le portefeuille traite beaucoup de données. Deux axes de recherche visent à éviter cela.

- **Récupération confidentielle.** Le Zcash Foundation a étudié l’[Oblivious Message Retrieval (OMR)](https://zfnd.org/oblivious-message-retrieval/) afin de déterminer si cette approche pouvait résoudre les récents problèmes de performance rencontrés par les utilisateurs de portefeuilles. La [récupération d’informations privées](/zcash-tech/private-information-retrieval) permet à un portefeuille de récupérer un élément sans que le serveur sache lequel.
- **Déplacement des détails de paiement hors chaîne.** Le [projet Tachyon](/zcash-tech/project-tachyon) propose de ne plus utiliser la blockchain pour transmettre les secrets de paiement, afin que les portefeuilles n’aient plus besoin de déchiffrement par essais. Il n’est pas encore en service.

L’article de Zcash Security sur la [messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/) présente le même problème. Certains portefeuilles téléchargent également toutes les données de mémo, sauf celles qui appartiennent à une adresse donnée, ce qui améliore la confidentialité au prix de ressources supplémentaires.

## Erreurs fréquentes

- **Supposer que le serveur connaît votre solde.** Il ne fait que transmettre des blocs compacts. Votre portefeuille les déchiffre et les interprète localement à l’aide de vos propres clés.
- **Arrêter la synchronisation trop tôt.** Certaines méthodes rendent les fonds dépensables récents disponibles avant la fin de la synchronisation, mais l’historique plus ancien et les notes peuvent être encore en cours de traitement.
- **Comparer la synchronisation de Zcash à celle d’une chaîne transparente.** Un processus plus lent peut être le prix à payer pour préserver la confidentialité. Le portefeuille effectue un travail qu’un serveur de monnaie publique effectuerait en lisant ouvertement les informations de votre compte.

## Questions fréquentes

<FaqItem q="Pourquoi la synchronisation de mon portefeuille prend-elle autant de temps ?">

Le portefeuille doit essayer de déchiffrer lui-même les sorties protégées. Le travail dépend de la taille de la chaîne, pas du nombre de paiements reçus. Un portefeuille qui est resté fermé un certain temps a davantage de données à rattraper.

</FaqItem>

<FaqItem q="Le serveur apprend-il mon solde pendant la synchronisation ?">

Non. Le serveur envoie des blocs compacts et ne voit pas quelles sorties se déchiffrent pour vous. La page [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) explique ce qu’un serveur de portefeuille léger peut tout de même observer.

</FaqItem>

<FaqItem q="Puis-je dépenser avant la fin de la synchronisation ?">

Oui, dans les portefeuilles qui analysent les blocs de manière non linéaire, pour les notes qu’ils ont déjà trouvées. L’historique plus ancien peut être encore en cours de chargement.

</FaqItem>

<FaqItem q="La synchronisation va-t-elle s’accélérer ?">

Plusieurs équipes y travaillent et certaines publient des mesures de performance, mais ces chiffres viennent des projets eux-mêmes. Les approches qui évitent complètement l’analyse, comme la récupération confidentielle et Tachyon, relèvent de la recherche ou en sont encore au stade de la proposition ; elles ne sont pas en service.

</FaqItem>

## Pages associées

- [Nœuds Lightwallet](/zcash-tech/lightwallet-nodes) : l’infrastructure lightwalletd dont dépendent les portefeuilles légers
- [Clés de visualisation](/zcash-tech/viewing-keys) : les clés utilisées par les portefeuilles pour détecter et déchiffrer leurs propres notes
- [Pepper Sync](/zcash-tech/pepper-sync) : le moteur de synchronisation de Zingo, avec une analyse non linéaire
- [Récupération d’informations privées](/zcash-tech/private-information-retrieval) : récupérer des données sans révéler ce que vous avez demandé
- [projet Tachyon](/zcash-tech/project-tachyon) : une proposition visant à supprimer le déchiffrement par essais
- [FROST](/zcash-tech/frost) : autorité de signature distribuée pour les ZEC protégées

## Ressources

- [Slipstream sur GitHub](https://github.com/zodl-inc/slipstream)
- [DAGSync : des portefeuilles Zcash adaptés aux graphes](https://words.str4d.xyz/dagsync-graph-aware-zcash-wallets/)
- [Oblivious Message Retrieval](https://zfnd.org/oblivious-message-retrieval/)
- [Une monnaie privée évolutive nécessite une messagerie privée évolutive](https://zecsec.com/posts/scalable-private-money-needs-scalable-private-messaging/)
