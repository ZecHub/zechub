# Shielded Labs

**Shielded Labs** est une organisation indépendante basée en Suisse, financée par des dons, qui renforce les capacités d’ingénierie et de recherche de Zcash. Sa mission déclarée est de créer une monnaie privée inarrêtable qui renforce la liberté humaine et la souveraineté individuelle, en mettant l’accent sur la durabilité, la sécurité et la mise à l’échelle du réseau.

<OrgLinks items='[{"label": "Website", "href": "https://shieldedlabs.net/"}, {"label": "Projects", "href": "https://shieldedlabs.net/projects/"}, {"label": "Team", "href": "https://shieldedlabs.net/team/"}, {"label": "GitHub", "href": "https://github.com/ShieldedLabs"}]' />

## En bref

| | |
|---|---|
| **Basée en** | Suisse, fondée sous la forme d’une association suisse |
| **Financement** | Dons de détenteurs de Zcash et de personnes qui la soutiennent |
| **Fonds de développement** | Fonctionne indépendamment du Fonds de développement et des récompenses de bloc |
| **Relations avec d’autres organisations** | Ne fait partie ni de Electric Coin Company, ni de Zcash Foundation, ni de Zcash Community Grants |
| **Priorité** | Recherche et ingénierie du protocole, plutôt que produits grand public |

## Projets

| Projet | Description |
|---|---|
| [Network Sustainability Mechanism](https://shieldedlabs.net/nsm/) | Modifications proposées pour soutenir la durabilité à long terme du plafond d’approvisionnement de 21 millions de ZEC de Zcash, notamment des destructions volontaires, une courbe d’émission plus régulière et la destruction des frais, décrites dans les ZIP 233, 234 et 235 |
| [Crosslink](https://shieldedlabs.net/crosslink-faq/) | Mise à niveau proposée du consensus hybride, qui ajoute la finalité par preuve d’enjeu à la production de blocs par preuve de travail de Zcash. Voir le protocole [Crosslink Protocol](/zcash-tech/crosslink-protocol) |
| [Dynamic Fees](https://shieldedlabs.net/fees/) | Travaux sur des frais de transaction déterminés par le marché, sur la base de transactions comparables |
| [Zero](https://shieldedlabs.net/zero/) | Une suite de logiciels d’infrastructure Zcash libres pour les exchanges, les pools de minage, les fournisseurs de portefeuilles et d’autres organisations |
| [Ironwood](https://shieldedlabs.net/ironwood/) | La mise à niveau du réseau et le nouveau pool protégé qui ont rétabli la vérifiabilité de l’approvisionnement en circulation après la vulnérabilité Orchard |
| [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) | Recherche et ingénierie en vue de mettre au point une cryptographie post-quantique à haute assurance pour Zcash |

Shielded Labs apporte également son soutien aux opérateurs de nœuds en fournissant une infrastructure de longue durée et une assistance de niveau entreprise.

## Epoch

Epoch a été annoncé le 1er octobre 2026. Son objectif est de produire une cryptographie à haute assurance prête à être déployée, qui reste sécurisée malgré l’évolution des capacités des attaquants, notamment les ordinateurs quantiques, les attaques assistées par l’IA et les adversaires étatiques. Il recourt à la vérification formelle pour démontrer que les implémentations correspondent à la conception cryptographique.

Le projet est dirigé par trois cryptographes :

- **Ulrich Haböck**, cryptographe en chef. Il a auparavant travaillé comme cryptographe chez StarkWare et comme cryptographe appliqué chez Polygon Labs (Polygon Zero).
- **Luke Edwards**, ingénieur en cryptographie. Il a auparavant fait partie de l’équipe d’ingénierie cryptographique de Aztec à partir de 2022, où il a récemment occupé le poste de responsable technique.
- **Suyash Bagad**, ingénieur en cryptographie. Il a auparavant travaillé chez Aztec, où il a contribué à la bibliothèque cryptographique Barretenberg et à la famille de systèmes de preuve PLONK.

La phase 1 porte sur la recherche et la conception : examen des recherches existantes, évaluation des constructions candidates au regard des exigences de sécurité et de performance de Zcash, et rédaction d’une proposition concrète de conception post-quantique, en coordination avec [Project Tachyon](/zcash-tech/project-tachyon) et d’autres initiatives. L’objectif est de disposer d’une implémentation prête à être déployée d’ici fin 2027, qui pourrait servir de base à une future mise à niveau du réseau. Shielded Labs indique qu’elle devrait offrir au moins 128 bits de sécurité, s’appuyer sur des hypothèses minimales et bien comprises, et faire l’objet d’une vérification formelle.

## Ironwood

En 2026, Taylor Hornby, chercheur en sécurité chez Shielded Labs, a découvert une vulnérabilité critique permettant la contrefaçon dans le pool protégé Orchard. Elle a été corrigée par une mise à niveau d’urgence du réseau menée par ZODL.

[Ironwood](/zcash-tech/ironwood) a ensuite rétabli la confiance indépendante dans l’approvisionnement en circulation. Il crée un nouveau pool protégé qui utilise le circuit Orchard corrigé et scelle le pool Orchard d’origine, de sorte que les fonds ne peuvent en sortir que par le sas comptable existant de Zcash. Project Tachyon, Valar Group et ZODL ont contribué à définir l’architecture, rédigé les règles de consensus et effectué la vérification formelle. Le Zcash Foundation a implémenté Ironwood dans Zebra. Shielded Labs a participé à la découverte et à la correction de la vulnérabilité, à la conception et à l’examen de la solution, ainsi qu’à la préparation de l’écosystème à son activation.

## Informations sur la gouvernance

Shielded Labs publie une [page de gouvernance](https://shieldedlabs.net/governance/) qui suit les sondages sur le protocole, la participation au ZCAP, le financement dirigé par les détenteurs de pièces et les portefeuilles qui prennent en charge le vote.

Zcash ne recourt pas à la gouvernance automatique on-chain pour les modifications du protocole. Les sondages et les contributions de la communauté sont des signaux consultatifs qui alimentent un processus de consensus informel, et la page de Shielded Labs vise à faciliter le suivi et la vérification de ces signaux. Voir [Vote des détenteurs de pièces protégés](/zcash-tech/shielded-coinholder-voting) et la [Vue d’ensemble du financement et de la gouvernance](/zcash-community/zcash-governance).

## Financement

Shielded Labs est financé par des dons. Deux dons ont été rendus publics :

- Le 20 janvier 2026, Tyler et Cameron Winklevoss ont fait don de 3 221 ZEC, soit environ 1,2 million USD à l’époque, pour soutenir le Network Sustainability Mechanism, Crosslink et Dynamic Fees. Il s’agissait de leur deuxième don ; le premier, en 2023, avait contribué à la formation de l’équipe Crosslink ([The Block](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492)).
- Le 6 février 2026, Vitalik Buterin a fait un deuxième don à Crosslink afin de l’aider à passer du stade de prototype à celui d’un réseau de test permanent et incitatif, puis à atteindre un niveau de préparation au déploiement.

## Collaboration avec d’autres organisations

Shielded Labs définit ses propres priorités, suit le processus ZIP et indique travailler en étroite collaboration avec ZODL et Zcash Foundation.

## Pages associées

- Protocole [Crosslink Protocol](/zcash-tech/crosslink-protocol) : la conception de la finalité par preuve d’enjeu sur laquelle travaille Shielded Labs
- [Ironwood](/zcash-tech/ironwood) : la mise à niveau qui a rétabli l’approvisionnement en circulation
- Project [Tachyon](/zcash-tech/project-tachyon) : l’initiative de mise à l’échelle avec laquelle Epoch coordonne ses efforts
- [ZODL](/zcash-organizations/zodl) et [Zcash Foundation](/zcash-organizations/zcash-foundation) : les organisations avec lesquelles Shielded Labs travaille
- [Obscura Labs](/zcash-organizations/obscura-labs) : une organisation indépendante au Nigeria dont l’annonce remercie Shielded Labs pour son soutien

## Sources

- [Shielded Labs : projets](https://shieldedlabs.net/projects/), [Epoch](https://shieldedlabs.net/epoch-future-proof-cryptography-for-zcash/) et [Ironwood](https://shieldedlabs.net/ironwood/)
- [Shielded Labs : une organisation indépendante non américaine](https://forum.zcashcommunity.com/t/shielded-labs-an-independent-non-us-organization/43855), forum de la communauté Zcash
- [Les jumeaux Winklevoss font don de 1,2 million de dollars en ZEC pour soutenir le développement indépendant de Zcash](https://www.theblock.co/news/ecosystems/2026-01-21-winklevoss-twins-donate-1-2m-in-zec-to-back-independent-zcash-development-386492), The Block
