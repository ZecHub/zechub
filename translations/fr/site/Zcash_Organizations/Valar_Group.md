# Valar Group

**Valar Group** est un groupe d’ingénierie indépendant qui travaille à la mise à l’échelle de Zcash et à la gouvernance privée pour les détenteurs de ZEC. Ses principaux projets sont Shielded Vote, un système privé de vote des détenteurs de jetons, et [Zakura](/zcash-tech/zakura-node), un nœud complet Zcash qu’il codirige avec le projet Tachyon.

<OrgLinks items='[{"label": "Website", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## En bref

| | |
|---|---|
| **Dirigé par** | Dev Ojha, cofondateur de Osmosis |
| **Priorités** | Gouvernance privée des détenteurs de jetons, logiciels de nœud complet, synchronisation des portefeuilles et mise à l’échelle du réseau |
| **Principaux projets** | Shielded Vote, Zakura, recherche privée d’informations (PIR) |
| **Collabore avec** | Le projet Tachyon, ZODL, le Zcash Foundation et Shielded Labs |

Valar Group intervient comme contributeur indépendant et n’est pas propriétaire du protocole. Les modifications du protocole passent toujours par les ZIP, l’implémentation, l’examen et les signaux de la communauté. Son rôle consiste à concevoir, construire et publier les systèmes qui rendent ces processus réalisables.

## Shielded Vote

Zcash ne dispose d’aucun mécanisme de gouvernance on-chain automatique. Les sondages des détenteurs de jetons sont des signaux consultatifs qui alimentent un processus plus large de consensus approximatif. Valar Group a créé **Shielded Vote** afin que les détenteurs puissent voter à partir de soldes protégés sans révéler leur identité ni le montant de leurs avoirs.

Voici comment cela fonctionne, en bref :

- **Un ZEC, une voix.** Chaque Ironwood ZEC détenue à une hauteur de snapshot compte comme une voix. Les votants prouvent qu’ils détenaient un solde non dépensé à cette hauteur et créent une note de vote contrôlée par une clé de gouvernance distincte.
- **Montants chiffrés.** Chaque vote est divisé en 16 parts chiffrées et transmis à des serveurs de soumission à des moments aléatoires, afin qu’il ne puisse pas être associé aux notes qui le sous-tendent. Les montants sont additionnés au moyen du chiffrement homomorphe.
- **Preuves privées.** La recherche privée d’informations permet de prouver qu’une note n’a pas été dépensée sans révéler son nullifier. La publication sur le forum indique que le composant PIR a fait l’objet d’un audit de Zellic.
- **Contrôle partagé.** Dans la conception proposée, un multisig de coordination réunissant 2 représentants sur 5 du projet Tachyon, du Zcash Foundation, de ZODL, de Shielded Labs et de Valar Group crée les tours de vote et admet les validateurs. Au moins 10 validateurs exécutent la chaîne et détiennent des parts de la clé de déchiffrement. Un seuil des deux tiers est nécessaire pour déchiffrer le décompte final, de sorte qu’aucune partie ne peut lire les votes individuels.

### Le sondage NU7

Le système de Valar Group a organisé le sondage des détenteurs de jetons NU7 en 2026. Seuls les ZEC dépensables dans Ironwood au snapshot du 24 août pouvaient voter, et le vote s’est déroulé du 25 août au 14 septembre. Près de 2,4 millions des quelque 3,6 millions de ZEC admissibles ont participé, dépassant le seuil de participation de 1 million de ZEC. Consultez [Voting des détenteurs de jetons protégés](/zcash-tech/shielded-coinholder-voting) pour connaître les décisions du sondage et savoir comment participer.

## Zakura

**Zakura** est un nœud complet Zcash basé sur la base de code de Zebra et compatible avec ses règles de consensus. Valar Group et le projet Tachyon le codirigent. La version 1.0.0 a été publiée le 15 juillet 2026, avant la fin de vie de zcashd, le 18 juillet. Elle prend en charge Ironwood, propose un mode de compatibilité qui suit l’interface de zcashd et peut démarrer à partir d’un snapshot. Consultez [Zakura Node](/zcash-tech/zakura-node) pour découvrir ses fonctionnalités et sa configuration, et [Nœuds complets](/zcash-tech/full-nodes) pour savoir comment il se compare à Zebra.

## Recherche privée d’informations

Les portefeuilles protégés doivent analyser une grande quantité de données de la chaîne. Valar Group développe des services et des bibliothèques PIR afin qu’un portefeuille puisse récupérer les preuves nécessaires sans télécharger des ensembles entiers de nullifiers ni révéler les notes qui l’intéressent. La PIR est un élément essentiel de Shielded Vote et vise, plus largement, à accélérer la synchronisation privée des portefeuilles.

## Ironwood

Après la vulnérabilité Orchard, le projet Tachyon, Valar Group et ZODL ont contribué à définir l’architecture de [Ironwood](/zcash-tech/ironwood), rédigé ses règles de consensus et effectué les travaux de vérification formelle. Shielded Labs et le Zcash Foundation ont également participé, et la Fondation a implémenté Ironwood dans Zebra.

## Pages associées

- [Zakura Node](/zcash-tech/zakura-node) : le nœud complet que codirige Valar Group
- [Vote des détenteurs de jetons protégés](/zcash-tech/shielded-coinholder-voting) : fonctionnement des sondages et modalités de vote
- [Projet Tachyon](/zcash-tech/project-tachyon) : l’effort de mise à l’échelle auquel collabore Valar Group
- [Shielded Labs](/zcash-organizations/shielded-labs) : l’une des cinq organisations du multisig de Shielded Vote
- [ZODL](/zcash-organizations/zodl) : une autre organisation du multisig de Shielded Vote

## Sources

- [La chaîne de vote des détenteurs de jetons](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, août 2026
- [Zcash Rapport du troisième trimestre : Zakura lancement, l’offre de Privacy Pool revient à 29 %](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
