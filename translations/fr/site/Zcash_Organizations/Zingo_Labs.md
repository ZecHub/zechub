# Zingo Labs

**Zingo Labs** est une équipe à code source ouvert qui développe des logiciels Zcash pour les portefeuilles et l’infrastructure. Elle crée le portefeuille **Zingo** pour mobile et ordinateur, la bibliothèque de portefeuilles **Zingolib**, ainsi que **Zaino**, un indexeur qui alimente les portefeuilles et les explorateurs de blocs à partir d’un nœud Zebra.

<OrgLinks items='[{"label": "Site web", "href": "https://zingolabs.org/"}, {"label": "GitHub", "href": "https://github.com/zingolabs"}, {"label": "X", "href": "https://x.com/ZingoLabs"}]' />

## En bref

| | |
|---|---|
| **Produits** | Portefeuille Zingo (mobile et ordinateur), Zingolib, Zaino, zingo-cli |
| **Autres projets** | Travaux sur la pile Z3, ZeWIF, ZExCavator, Chasqui, zcash-local-net |
| **Financement** | Zcash Community Grants et autres financements de l’écosystème |
| **Collabore avec** | Zcash Foundation, Shielded Labs, Blockchain Commons, Nym |

## Portefeuille Zingo

Zingo est un portefeuille Zcash pour Android, iOS et ordinateur. Il repose sur Zingolib et comprend un carnet d’adresses, des mémos protégés et plusieurs langues. Vous trouverez les téléchargements sur [zingolabs.org](https://zingolabs.org/).

- **Ironwood.** Zingo a intégré la prise en charge de Ironwood lors de l’activation de la mise à niveau du réseau, le 28 juillet 2026. Les fonds que vous envoyez sont versés dans Ironwood, et la monnaie reste dans Orchard. La sortie iOS a été retardée lors de l’examen d’Apple. Zingo a indiqué que cette version n’incluait pas encore la confidentialité du mixnet Nym.
- **Zingo 3.0 (31 octobre).** L’application mobile a ajouté la prise en charge de NU7 et un onglet Échange proposant des cours, des dépôts, un suivi en temps réel et un historique, relié à l’explorateur SwapKit. Les écrans principaux ont également été repensés.

Pour comparer ce portefeuille à d’autres, consultez la [liste des portefeuilles](/wallets). Téléchargez toujours l’application depuis le site officiel ou les pages des boutiques, et lisez les notes de version avant de la mettre à jour.

## Zingolib et zingo-cli

**Zingolib** est la bibliothèque Rust qui se trouve derrière Zingo. Elle met des fonctions de portefeuille à la disposition d’autres applications, et **zingo-cli** est un portefeuille léger en ligne de commande qui communique avec un indexeur tel que Zaino. Consultez le [Zingolib et le Zainotutoriel](/guides/zingolib-and-zaino-tutorial).

## Zaino

**Zaino** est un indexeur Rust de la blockchain Zcash. Il lit les données de la chaîne depuis un validateur [Zebra](/zcash-tech/zebra-full-node) et dessert les portefeuilles, les explorateurs et d’autres clients, notamment pour la chaîne finalisée et la mempool. Il fait partie de la pile Z3[](/zcash-tech/z3-stack) et constitue la voie de remplacement de lightwalletd, puisque zcashd n’est plus pris en charge depuis le 18 juillet 2026. Voir [Zaino](/zcash-tech/zaino).

Zaino a reçu des subventions par l’intermédiaire de Zcash Community Grants. Une subvention de maintenance d’un an, proposée en mai 2026, a été reportée en juin 2026 jusqu’à ce que Zaino soit prêt pour une utilisation en production. Consultez les notes de version du projet pour connaître son état actuel.

## Autres projets

| Projet | Description |
|---|---|
| Z3 | Le projet visant à remplacer zcashd par Zebra, Zaino et Zallet. L’équipe Zingo indique qu’elle y consacre la majeure partie de son temps de développement Rust |
| ZeWIF | Un format d’interopérabilité pour les portefeuilles, développé avec Blockchain Commons |
| ZExCavator | Un projet de récupération d’anciens fichiers de portefeuille, lancé par James Katz avec la communauté Zcash Brasil. Le projet est en cours. Pour récupérer des fonds, consultez [Récupérer des fonds](/using-zcash/recovering-funds) |
| Chasqui | Un projet qui compile et affine les statistiques de Zcash |
| zcash-local-net | Des outils qui démarrent et gèrent des nœuds, des indexeurs et des clients légers Zcash pour les tests d’intégration |

## Hackfest à Rome

Une subvention Zcash Community Grants approuvée en février 2026 a financé une hackfest Zingo Labs de deux semaines à Rome, en mai. Selon le billet de suivi, les participants ont intégré le mixnet Nym à Zingolib, afin que les portefeuilles basés sur Zingolib puissent envoyer des transactions au réseau par l’intermédiaire de Nym. Ils ont également assisté au Zcash Dev Summit, à ZKProof et à Eurocrypt.

## Pages associées

- [Zaino](/zcash-tech/zaino) : présentation détaillée de l’indexeur
- [Pile Z3](/zcash-tech/z3-stack) : Zebra, Zaino et Zallet
- [Zcash Foundation](/zcash-organizations/zcash-foundation) : maintient Zebra et travaille avec Zingo Labs sur Zaino
- [Zcash Community Grants](/zcash-organizations/zcash-community-grants) : finance des projets Zingo Labs
- [Récupérer des fonds](/using-zcash/recovering-funds) : outils pour les anciens portefeuilles

## Sources

- [Ironwood dans Zingo](https://forum.zcashcommunity.com/t/ironwood-in-zingo/56833), forum communautaire Zcash, 28 juillet 2026
- [Zingo version 3.0.0](https://github.com/zingolabs/zingo-mobile/releases/tag/zingo-3.0.0-324), GitHub
- [Zingo Labs : Zcash par tous, pour tous](https://forum.zcashcommunity.com/t/zingo-labs-zcash-by-anyone-for-everyone/50698), forum communautaire Zcash
- [Zingo Labs Hackfest, proposition de subvention](https://forum.zcashcommunity.com/t/zingo-labs-hackfest-grant-proposal/54602) et [Zaino Unchained](https://forum.zcashcommunity.com/t/zaino-unchained/55849), forum communautaire Zcash
