<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Project_Tachyon.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Projet Tachyon

<FaqGlance items='[{"label":"Status","text":"Proposal in development. Not activated, and not part of NU7 (active since Nov 6, 2026)"},{"label":"Author","text":"Sean Bowe, first published April 2, 2025","href":"https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/"},{"label":"Goal","text":"Wallet sync that follows your activity, not the size of the chain"},{"label":"Long-term target","text":"More than 50,000 private payments per second"}]' />

## En bref

- Aujourd’hui, un portefeuille protégé doit essayer de déchiffrer une grande partie de la blockchain pour trouver ses propres paiements. C’est la principale raison pour laquelle la synchronisation des données protégées est lente.
- Tachyon remplace cette approche par une **synchronisation oblivieuse** : le portefeuille récupère ce dont il a besoin sans tout analyser et sans indiquer à un serveur quelles parties il souhaite obtenir.
- Cette proposition déplace également les détails du paiement de la blockchain vers la demande de paiement elle-même, ce qui simplifie le protocole et confie davantage de responsabilités aux portefeuilles.
- Il s’agit d’une proposition, et non d’une fonctionnalité disponible, qui nécessite un effort d’ingénierie de l’ampleur de la mise à niveau Sapling.

## Le problème résolu par Tachyon

Zcash masque le destinataire d’un paiement. C’est tout l’intérêt, mais cela pose un problème délicat : si personne ne peut savoir à qui appartient un paiement, comment votre propre portefeuille peut-il trouver les vôtres ?

Avec Bitcoin, c’est simple. Les adresses sont publiques : un portefeuille peut donc demander à un serveur « qu’est-ce qui a été envoyé à cette adresse ? » et obtenir une réponse. Un portefeuille Zcash ne peut pas poser cette question, car cela révélerait précisément ce que le pool protégé est conçu pour masquer.

Zcash procède donc autrement. L’expéditeur chiffre les détails du paiement et les place dans la transaction elle-même. Votre portefeuille parcourt ensuite les transactions de la chaîne et essaie de déchiffrer chacune d’elles. Presque toutes les tentatives échouent, et les quelques-unes qui aboutissent correspondent à vos paiements. C’est ce qu’on appelle le **déchiffrement par essais**. Cette méthode est confidentielle et correcte, mais lente.

![Today a Zcash wallet downloads every shielded transaction and tries to decrypt each one, with almost every attempt failing, to find the few payments that belong to it](/content-images/tachyon-scanning-today.svg)

Le problème, c’est de quoi dépend ce travail. L’effort fourni par votre portefeuille dépend de la taille de la chaîne, et non du nombre de paiements que vous avez reçus. Une personne qui n’a jamais reçu de paiement doit effectuer presque autant de travail qu’une personne qui en reçoit tous les jours. À mesure que Zcash grandit, la situation empire pour tout le monde. Pour reprendre les mots de la proposition, « cela ne passe tout simplement pas à l’échelle ».

## Ce que change Tachyon

Tachyon s’attaque au problème à la racine : il cesse d’utiliser la blockchain comme canal de transmission des secrets de paiement.

À la place, les détails dont vous avez besoin sont transmis hors bande avec la demande de paiement elle-même. Une demande de paiement, une URI ou un code QR contient les informations qui étaient auparavant chiffrées dans la transaction. Sean Bowe présente cette approche comme la première adoption des **paiements hors bande** dans un protocole protégé Zcash. Dès lors que la chaîne ne contient plus ces informations, votre portefeuille n’a plus aucune raison de la parcourir, et le problème du déchiffrement par essais disparaît.

Votre portefeuille doit toujours connaître l’état actuel de la chaîne pour pouvoir dépenser. C’est le deuxième volet de la conception : la **synchronisation oblivieuse**, une méthode permettant à un portefeuille de récupérer les éléments précis dont il a besoin sans révéler au serveur lesquels il a demandés.

![With Tachyon the sender passes payment details to the recipient out of band, and the wallet uses oblivious synchronization to retrieve only the data it needs instead of scanning the whole chain](/content-images/tachyon-oblivious-sync.svg)

## Ce que cela changerait pour les utilisateurs d’un portefeuille

- **La synchronisation ne s’allongerait plus avec la chaîne.** Le temps nécessaire à votre portefeuille pour rattraper son retard dépendrait de votre activité, et non de la taille de Zcash.
- **Les paiements ressembleraient davantage à la remise d’une facture.** La demande de paiement contient les informations dont le destinataire a besoin : l’échange entre l’expéditeur et le destinataire devient donc plus important qu’aujourd’hui.
- **Les portefeuilles auraient davantage de responsabilités.** Comme la chaîne ne conserverait plus de copie chiffrée des détails de vos paiements, la perte des données de votre portefeuille aurait plus de conséquences. La sauvegarde et la récupération ne seraient plus des fonctionnalités du protocole : le logiciel de portefeuille devrait les gérer correctement.
- **Certains éléments familiers seraient déplacés.** Tachyon retire du protocole de base la diversification des clés, les clés pour lecture seule et les adresses de paiement, et les confie à la couche du portefeuille. C’est l’un des aspects les plus lourds de conséquences de la proposition, qui fait encore l’objet de discussions.

## Évolution de la proposition

| Date | Événement |
|---|---|
| 2 avril 2025 | Sean Bowe publie la proposition, [Tachyon : Mise à l’échelle de Zcash grâce à la synchronisation oblivieuse](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) |
| 15 mai 2025 | Un document de suivi, [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/), examine les implications sur le consensus et le protocole |
| Juillet 2026 | [Zakura](/zcash-tech/zakura-node), un nœud complet développé conjointement par l’équipe de Tachyon et Valar Group, est publié |
| 17 septembre 2026 | Le périmètre convenu pour NU7 n’inclut pas Tachyon ([ZIP 259](https://zips.z.cash/zip-0259)) |
| 28 septembre 2026 | Udon, un composant développé à l’origine pour Tachyon, est intégré à Zakura Common, une bibliothèque cryptographique partagée ([CoinDesk](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan)) |
| 6 novembre 2026 | NU7 est activée au bloc 3 543 405, avec des blocs visés toutes les 25 secondes et sans nouveau format de transaction ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)) |

Le rapport de CoinDesk sur la publication d’Udon précise les limites du projet : il indique qu’Udon ne démontre pas la vitesse de Tachyon et que la mise à niveau nécessite encore des travaux de développement et un audit de sécurité avant de pouvoir être envisagée pour activation. Le même rapport indique que l’objectif à long terme fixé par Sean Bowe et Dev Ojha est de dépasser les 50 000 paiements privés par seconde.

Selon un résumé de BigGo Finance, source secondaire, des propos de Bowe et d’Ojha, le plan comporte trois volets : des preuves récursives, afin qu’un nœud vérifie une preuve par bloc plutôt qu’une preuve par transaction protégée ; la compression de l’ensemble des nullifiers ; et la recherche d’informations privées, afin que les portefeuilles puissent trouver leurs paiements sans révéler lesquels. Considérez cela comme une description des intentions, et non comme une spécification.

## Examen technique approfondi

Tachyon est présenté comme une modification rétrocompatible du protocole Orchard. Il pourrait être déployé soit sous la forme d’une mise à niveau du pool Orchard existant, soit sous la forme d’un pool protégé distinct, auquel on accéderait par un [sas comptable](/zcash-tech/the-turnstile), le même mécanisme que Zcash a utilisé pour Ironwood. Ce choix influe sur le déploiement, et non sur la conception.

La proposition reprend plusieurs éléments de Orchard : la rerandomisation des clés RedPallas, les engagements de valeur homomorphes et les signatures de liaison, ainsi que la structure de clés partitionnée qui permet à un appareil de déléguer la génération de preuves sans céder le pouvoir de dépense.

Les travaux sur la mise à l’échelle reposent sur les **données porteuses de preuves**, une technique où les données sont accompagnées d’une preuve de leur propre exactitude. Leur combinaison avec d’autres données porteuses de preuves produit alors un résultat qui hérite de ces preuves et les étend. Cela permet de compresser une grande quantité de travail vérifié en un élément de petite taille, rapide à vérifier. Halo, découvert par l’équipe à l’origine de Zcash, a rendu les données porteuses de preuves suffisamment pratiques pour servir de base à cette approche.

Le troisième volet porte sur les **agrégats de transactions protégées**, qui modifient la manière dont les changements d’état protégés sont communiqués et ont des répercussions sur le fonctionnement de la signature.

## État d’avancement des travaux

Tachyon est une **proposition, et non une fonctionnalité disponible**. Elle avait été désignée comme candidate pour NU7, mais NU7 est désormais activée et comprend d’autres changements : des blocs visés toutes les 25 secondes, une nouvelle répartition des frais de transaction et la fin des transactions de version 4. Aucune date d’activation n’a été fixée pour Tachyon. L’auteur de la proposition la décrit comme un plan concret qui nécessite un effort d’ingénierie comparable à celui de Sapling, certaines questions plus complexes étant volontairement laissées pour plus tard.

Des travaux connexes sont déjà visibles. [Zakura](/zcash-tech/zakura-node) présente un aperçu de certains changements au niveau du réseau, et les recherches sur la [recherche d’informations privées](/zcash-tech/private-information-retrieval) visent à résoudre le même goulot d’étranglement lors de l’analyse, mais selon une approche différente.

## Idées reçues

- **Tachyon n’est pas en service.** Aucun portefeuille ne l’utilise aujourd’hui, et aucune mise à niveau ne l’a activée.
- **Tachyon ne fait pas partie de NU7.** NU7 a été activée le 6 novembre 2026 sans cette proposition. Elle porte sur des blocs plus courts, le recyclage des frais et la fin des transactions de version 4.
- **Tachyon n’est pas la même chose que Ironwood.** Ironwood a été activée en juillet 2026 et concernait le pool Orchard et le sas comptable. Tachyon est une proposition ultérieure distincte sur la mise à l’échelle.
- **Tachyon ne réduit pas la confidentialité.** L’objectif est de préserver l’indistinguabilité du registre tout en supprimant le coût lié à la mise à l’échelle, et non de sacrifier la confidentialité au profit de la vitesse.
- **La vérification de zk-SNARK n’a jamais été le goulot d’étranglement.** La proposition indique clairement que la lenteur vient de la manière dont les portefeuilles découvrent et coordonnent l’état, et non du coût de vérification des preuves.
- **Udon n’est pas Tachyon.** C’est l’un des composants développés pour Tachyon, publié en avant-première dans un logiciel partagé. Il n’active rien sur le réseau.

## Glossaire

| Terme | Signification |
|---|---|
| Déchiffrement par essais | Tentative de déchiffrer les transactions une par une pour trouver celles qui vous sont adressées |
| Distribution des secrets en bande | Intégration du secret de paiement dans la transaction sur la blockchain, comme le fait Zcash aujourd’hui |
| Paiement hors bande | Transmission directe des détails du paiement entre l’expéditeur et le destinataire, plutôt que par l’intermédiaire de la chaîne |
| Synchronisation oblivieuse | Récupération des données de la chaîne dont un portefeuille a besoin sans révéler quelles données ont été demandées |
| Données porteuses de preuves (PCD) | Données accompagnées d’une preuve de leur propre exactitude, de sorte que les preuves puissent être combinées et compressées |
| Agrégat de transactions protégées | Méthode de Tachyon pour regrouper les changements d’état protégés, ce qui modifie leur communication et leur signature |
| Indistinguabilité de Ledger | Propriété selon laquelle les transactions protégées ne peuvent pas être distinguées les unes des autres |

## FAQ

<FaqItem q="Will this make my wallet sync faster?">
C’est l’objectif. Le temps de synchronisation dépendrait de votre activité, et non de la taille de la chaîne. Rien n’a encore été publié, il n’y a donc pas de chiffre mesuré à communiquer.
</FaqItem>

<FaqItem q="Do I need to do anything now?">
Non. Tachyon est une proposition. Si elle est adoptée, elle serait intégrée au moyen d’une mise à niveau du réseau, avec le préavis habituel.
</FaqItem>

<FaqItem q="Does removing viewing keys mean losing the ability to share read access?">
La proposition déplace cette fonctionnalité du protocole de base vers la couche du portefeuille. La manière dont cela se traduira concrètement fait partie des questions encore ouvertes.
</FaqItem>

<FaqItem q="Is my money at risk if Tachyon ships?">
Le déploiement se ferait soit au moyen d’une mise à niveau Orchard, soit par l’intermédiaire d’un sas comptable. Ces deux options sont conçues pour que les fonds soient transférés selon des règles comptables publiques. La page [Ironwood](/zcash-tech/ironwood) explique comment fonctionne un sas comptable.
</FaqItem>

## Pages connexes

- [Recherche d’informations privées](/zcash-tech/private-information-retrieval) - une autre approche du même goulot d’étranglement lié à l’analyse des portefeuilles
- [Zakura Node](/zcash-tech/zakura-node) - un nœud développé conjointement par l’équipe de Tachyon et Valar Group
- [Ironwood](/zcash-tech/ironwood) - la mise à niveau activée en juillet 2026, souvent confondue avec Tachyon
- [Le sas comptable](/zcash-tech/the-turnstile) - le mécanisme que Tachyon pourrait utiliser s’il était déployé sous la forme de son propre pool
- [Sécurité post-quantique](/zcash-tech/post-quantum-security) - travaux à plus long terme sur le protocole
- [Comment Zcash est organisé](/start-here/how-zcash-is-organized) - qui mène ces travaux et comment l’écosystème s’articule

## Ressources

- [Tachyon : Mise à l’échelle de Zcash grâce à la synchronisation oblivieuse](https://seanbowe.com/blog/tachyon-scaling-zcash-oblivious-synchronization/) - Sean Bowe, 2 avril 2025, la proposition d’origine
- [Tachyaction at a Distance](https://seanbowe.com/blog/tachyaction-at-a-distance/) - Sean Bowe, 15 mai 2025, implications sur le consensus et le protocole
- [Le blog de Sean Bowe](https://seanbowe.com/blog/) - où est publiée la série Tachyon
- [tachyon.z.cash](https://tachyon.z.cash/) - site du projet
- [CoinDesk, 29 septembre 2026](https://www.coindesk.com/tech/2026/09/29/zcash-s-faster-private-payment-code-is-being-rebuilt-for-its-bigger-scaling-plan) - Udon intégré à Zakura Common
- [CoinDesk, 6 novembre 2026](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments) - NU7 est activée
