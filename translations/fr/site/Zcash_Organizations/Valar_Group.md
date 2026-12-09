# Valar Group

**Valar Group** est un groupe d’ingénierie indépendant qui travaille à la mise à l’échelle de Zcash et à la gouvernance privée pour les détenteurs de ZEC. Ses principaux projets sont Shielded Vote, un système de vote privé pour les détenteurs de jetons, et [Zakura](/zcash-tech/zakura-node), un nœud complet Zcash qu’il codirige avec le projet Tachyon.

<OrgLinks items='[{"label": "Site web", "href": "https://valargroup.dev/"}, {"label": "GitHub", "href": "https://github.com/valargroup"}]' />

## En bref

| | |
|---|---|
| **Dirigé par** | Dev Ojha, cofondateur de Osmosis |
| **Domaines d’intérêt** | Gouvernance privée des détenteurs de jetons, logiciels de nœud complet, synchronisation des portefeuilles et mise à l’échelle du réseau |
| **Principaux projets** | Shielded Vote, Zakura, récupération d’informations privée (PIR) |
| **Collabore avec** | Le projet Tachyon, ZODL, le Zcash Foundation et Shielded Labs |

Valar Group intervient en tant que contributeur indépendant et n’est pas propriétaire du protocole. Les modifications du protocole passent toujours par les ZIP, l’implémentation, l’examen et les signaux de la communauté. Son rôle consiste à concevoir, développer et publier les systèmes qui facilitent ces processus.

## Shielded Vote

Zcash ne dispose d’aucune gouvernance on-chain automatique. Les sondages auprès des détenteurs de jetons sont des signaux consultatifs qui alimentent un processus plus large de consensus approximatif. Valar Group a développé **Shielded Vote** afin que les détenteurs puissent voter à partir de soldes protégés sans révéler leur identité ni le montant qu’ils détiennent.

Voici comment le système fonctionne, en bref :

- **Un ZEC, un vote.** Chaque Ironwood ZEC détenu à la hauteur de bloc de l’instantané compte comme un vote. Les électeurs prouvent qu’ils détiennent un solde non dépensé à cette hauteur et créent une note de vote contrôlée par une clé de gouvernance distincte.
- **Montants chiffrés.** Chaque vote est divisé en 16 parts chiffrées et envoyé à des serveurs de soumission à des moments aléatoires, afin qu’il soit impossible de relier un vote aux notes qui le sous-tendent. Les montants sont additionnés à l’aide du chiffrement homomorphe.
- **Preuves privées.** La récupération d’informations privée est utilisée pour prouver qu’une note n’avait pas été dépensée sans révéler son nullifier. La publication sur le forum indique que le composant PIR a été audité par Zellic.
- **Contrôle partagé.** Dans la conception proposée, une multisignature de coordinateurs composée de 2 représentants sur 5 du projet Tachyon, du Zcash Foundation, de ZODL, de Shielded Labs et de Valar Group crée les tours de vote et admet les validateurs. Au moins 10 validateurs exécutent la chaîne et détiennent des parts de la clé de déchiffrement. Un seuil des deux tiers est nécessaire pour déchiffrer le décompte final, de sorte qu’aucune partie ne puisse lire les votes individuels.

### Le sondage NU7

Le système de Valar Group a organisé le sondage des détenteurs de jetons NU7 en 2026. Seuls les ZEC dépensables dans Ironwood à l’instantané du 24 août pouvaient voter, et le vote s’est déroulé du 25 août au 14 septembre. Près de 2,4 millions des quelque 3,6 millions de ZEC admissibles ont participé, dépassant le seuil de participation de 1 million de ZEC. Consultez [Vote protégé des détenteurs de jetons](/zcash-tech/shielded-coinholder-voting) pour découvrir les décisions prises lors du sondage et savoir comment y participer.

## Zakura

**Zakura** est un nœud complet Zcash fondé sur la base de code de Zebra et compatible avec ses règles de consensus. Valar Group et le projet Tachyon le codirigent. La version 1.0.0 a été publiée le 15 juillet 2026, avant la fin de vie de zcashd, le 18 juillet. Elle prend en charge Ironwood, propose un mode de compatibilité qui suit l’interface de zcashd et peut démarrer à partir d’un instantané. Consultez [Zakura Nœud](/zcash-tech/zakura-node) pour découvrir ses fonctionnalités et savoir comment le configurer, et [Nœuds complets](/zcash-tech/full-nodes) pour savoir comment il se compare à Zebra.

## Récupération d’informations privée

Les portefeuilles protégés doivent analyser de nombreuses données de la chaîne. Valar Group développe des services et des bibliothèques PIR afin qu’un portefeuille puisse récupérer les preuves dont il a besoin sans télécharger des ensembles complets de nullifiers et sans révéler quelles notes l’intéressent. La PIR est un élément essentiel de Shielded Vote et vise également à accélérer de manière générale la synchronisation privée des portefeuilles.

## Ironwood

Après la vulnérabilité Orchard, le projet Tachyon, Valar Group et ZODL ont contribué à définir l’architecture de [Ironwood](/zcash-tech/ironwood), rédigé ses règles de consensus et effectué les travaux de vérification formelle. Shielded Labs et le Zcash Foundation ont également participé, et la Fondation a implémenté Ironwood dans Zebra.

## Pages associées

- [Zakura Nœud](/zcash-tech/zakura-node) : le nœud complet que codirige Valar Group
- [Vote protégé des détenteurs de jetons](/zcash-tech/shielded-coinholder-voting) : fonctionnement des sondages et modalités de vote
- [Projet Tachyon](/zcash-tech/project-tachyon) : l’effort de mise à l’échelle auquel participe Valar Group
- [Shielded Labs](/zcash-organizations/shielded-labs) : l’une des cinq organisations de la multisignature Shielded Vote
- [ZODL](/zcash-organizations/zodl) : une autre organisation de la multisignature Shielded Vote

## Sources

- [La chaîne de vote des détenteurs de jetons](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925), Zcash Community Forum, août 2026
- [Zcash Rapport du troisième trimestre : Zakura sont lancés, l’offre du pool privé revient à 29 %](https://www.techflowpost.com/en-US/article/34628), TechFlow
- [Ironwood](https://shieldedlabs.net/ironwood/), Shielded Labs
