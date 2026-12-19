[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Privacy_Tools/Shade_Protocol.md)

# Shade Protocol

Shade Protocol était un écosystème DeFi préservant la confidentialité, construit sur Secret Network. Il proposait un jeton de gouvernance et de trésorerie, une monnaie stable axée sur la confidentialité, des prêts et des échanges, avec des soldes et des transactions chiffrés.

> **Statut : arrêt progressif.** En juin 2026, l’équipe Shade a annoncé que le protocole entrait en mode maintenance : ShadeX, l’émission de SILK, les cautions, les outils d’analyse et le staking de SHD sont progressivement arrêtés, et l’équipe se concentre sur Feather, un produit de prêt distinct ([La voie vers Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)). Les détenteurs de SHD pouvaient brûler leurs jetons pour s’inscrire en vue d’une future allocation de Feather, sans montant garanti ; la période d’inscription a ensuite été avancée et est maintenant terminée ([CryptoSlate, 21 août 2026](https://cryptoslate.com/holders-face-permanent-token-destruction-with-no-guarantee-of-value-as-immediate-deadline-looms-for-shades-privacy-protocol/)). Par ailleurs, SCRT Labs a déclaré qu’elle cesserait son propre développement de la couche L1 Secret le 1er septembre 2026. Cette page est conservée comme témoignage de ce qu’était Shade. Ne l’utilisez pas comme guide d’un outil de confidentialité actif.

## Ce qu’était Shade

Shade fonctionnait sur Secret Network, une couche 1 basée sur Cosmos avec des **contrats intelligents chiffrés**. Les entrées, les sorties et l’état des contrats sont chiffrés, de sorte que les données restent hors du registre public. Les développeurs pouvaient créer des applications utilisant des données chiffrées sur Secret et, grâce à la messagerie inter-chaînes, sur d’autres blockchains.

![Secret Network Diagram](/content-images/1-yyZ5hFOw6z8zXX_rgJn5iw-9091067aa1.webp)

Le projet utilisait également deux composants standards de Cosmos :

- **Cosmos SDK**, un cadre modulaire permettant de créer des blockchains interopérables.
- **Tendermint Core**, qui fournit un consensus tolérant aux fautes byzantines (BFT) avec une finalité rapide.

![Cosmos SDK and Tendermint Core Diagram](/content-images/83dfbb311bfd6ce22d1c9468160d8e33b4c5ce8e-ed16bb7658.webp)

Ensemble, ces éléments permettaient à Shade de proposer des transactions chiffrées, une gestion privée des actifs et la divulgation sélective, tout en faisant partie de l’écosystème Cosmos plus vaste.

## Les deux jetons

| Jeton | Rôle |
| --- | --- |
| **Shade (SHD)** | Jeton de trésorerie, de gouvernance et de partage des revenus. Utilisé pour le staking, les propositions de gouvernance, la fourniture de liquidités et les cautions. |
| **Silk (SILK)** | Une monnaie stable axée sur la confidentialité. Au lieu de suivre une seule devise, elle était indexée sur un panier pondéré (USD, CAD, EUR, JPY, ainsi que l’or et le Bitcoin) afin d’éviter de dépendre d’un seul ancrage. |

Les deux utilisaient des **clés pour lecture seule**, de sorte que les soldes restaient cachés tant que leur propriétaire ne choisissait pas de les partager.

![Shade and Silk Tokens - Part 1](/content-images/9wTrxCdx8AoRcCwsGub13QXuY-807ed3b400.webp)

![Shade and Silk Tokens - Part 2](/content-images/IUC9YWfErTebCBsMkdbCnjSWGEY-4ed6d5cedf.webp)

## Ce que le projet proposait

- **Confidentialité.** Les entrées, les sorties et l’état chiffrés tenaient les soldes et l’historique des transactions à l’écart du registre public.
- **Valeur stable.** Silk visait à conserver sa valeur sans dépendre du dollar américain, en s’appuyant sur le panier de devises Silk. L’équipe estimait que l’or et le Bitcoin conservaient mieux leur valeur que les devises traditionnelles.
- **Gouvernance décentralisée.** Les détenteurs de jetons pouvaient proposer des changements et voter sur l’orientation du protocole.
- **Interopérabilité.** Sa présence dans l’écosystème Cosmos permettait à Shade d’interagir avec d’autres chaînes tout en préservant la confidentialité de ces transferts.

![Interoperability Diagram](/content-images/3zIwSJHEwP9tkn4aI0do0lhgFTE-2aed930de0.webp)

## Pourquoi ce projet figure ici

Shade est un projet distinct de Zcash. Il figure parmi les autres outils de confidentialité parce qu’il appliquait des idées similaires — l’état chiffré et la divulgation sélective — à la DeFi. Si vous cherchez aujourd’hui des moyens privés d’effectuer des échanges ou de conserver de la valeur, vérifiez l’état actuel de chaque projet avant de l’utiliser et privilégiez les outils que vous pouvez vérifier.

## Liens

- [Shade Protocol site web](https://shadeprotocol.io/)
- [La voie vers Feather](https://forum.shadeprotocol.io/t/the-road-to-feather/593)
- [Qu’est-ce que Shade Protocol ? (Medium)](https://medium.com/@shadeprotocoldevs/what-is-shade-protocol-efc1ef7aeabf)
- [Messari profil](https://messari.io/project/shade/profile)
