# Zcash Mises à niveau du réseau

Zcash évolue grâce aux mises à niveau du réseau : des changements coordonnés des règles que tous les nœuds acceptent, chacun étant activé à une hauteur de bloc définie. La plupart des mises à niveau ci-dessous ont leur propre page qui explique en termes simples ce qui a changé et pourquoi. Vous découvrez Zcash ? Lisez-les dans l’ordre, de Sprout à NU8.

Pour découvrir visuellement l’évolution de la confidentialité de Zcash au fil de ces mises à niveau, consultez [L’évolution de la confidentialité](https://zechub.wiki/zcash-evolution). Cette page est l’index. L’autre présente la chronologie.

<div className="hidden md:block">

| Mise à niveau | Activation (UTC) | Bloc | ID de branche | Changements |
|---|---|---|---|---|
| [Sprout](../zcash-tech/sprout) | 28 octobre 2016 | genèse | 00000000 | Le lancement : le premier pool protégé et les premières transactions privées de zk-SNARK |
| [Overwinter](../zcash-tech/overwinter) | 26 juin 2018 | 347,500 | 5ba81b19 | Protection contre les rejeux, versionnement des transactions et expiration, permettant des mises à niveau sûres |
| [Sapling](../zcash-tech/sapling) | 29 octobre 2018 | 419,200 | 76b809bb | Transactions protégées efficaces, assez rapides pour les téléphones et les portefeuilles matériels |
| [Blossom](../zcash-tech/blossom) | 11 décembre 2019 | 653,600 | 2bb40e60 | Blocs plus rapides, environ 75 secondes, et débit supérieur |
| [Heartwood](../zcash-tech/heartwood) | 16 juillet 2020 | 903,000 | f5b9230b | Récompenses de minage protégées et clients allégés (FlyClient) |
| [Canopy](../zcash-tech/canopy) | 18 novembre 2020 | 1,046,400 | e9ff75a6 | Le fonds de développement, le premier halving et la mise hors service du pool Sprout |
| [NU5](../zcash-tech/nu5) | 31 mai 2022 | 1,687,104 | c2d6d0b4 | Le pool Orchard sur Halo 2 (sans configuration de confiance), les adresses unifiées et les transactions v5 |
| [NU6](../zcash-tech/nu6) | 23 novembre 2024 | 2,726,400 | c8e71055 | Le coffre de blocage différé du fonds de développement et une nouvelle répartition du financement du développement |
| [NU6.1](../zcash-tech/nu6-1) | 24 novembre 2025 | 3,146,400 | 4dec4df0 | Gouvernance de ce financement par la communauté et les détenteurs de jetons |
| [NU6.2](../zcash-tech/nu6-2) | 3 juin 2026 | 3,364,600 | 5437f330 | Un correctif d’urgence qui a corrigé le circuit Orchard |
| [Ironwood (NU6.3)](../zcash-tech/ironwood) | 28 juillet 2026 | 3,428,143 | 37a5165b | Le pool Ironwood et un sas comptable public permettant à chacun d’auditer l’offre |
| [NU7](../zcash-tech/nu7) | 6 novembre 2026 | 3,543,405 | 77190ad9 | Blocs de 25 secondes (ZIP 218), recyclage des frais NSM (ZIP 235+237), retrait de Sprout (ZIP 2003) |
| [NU8](../zcash-tech/nu8) | 17 décembre 2026 | 3,685,000 | 42e13092 | Adresses transparentes post-quantiques avec signatures Bonsai (ZIP 273+274), aucun nouveau dépôt dans Sapling (ZIP 219), transactions v7 (ZIP 248) |

</div>

<div className="md:hidden">

| Mise à niveau | Activation (UTC) |
|---|---|
| [Sprout](../zcash-tech/sprout)<br />Le lancement : le premier pool protégé et les premières transactions privées de zk-SNARK | 28 octobre 2016<br />Bloc genèse |
| [Overwinter](../zcash-tech/overwinter)<br />Protection contre les rejeux, versionnement des transactions et expiration, permettant des mises à niveau sûres | 26 juin 2018<br />Bloc 347,500 |
| [Sapling](../zcash-tech/sapling)<br />Transactions protégées efficaces, assez rapides pour les téléphones et les portefeuilles matériels | 29 octobre 2018<br />Bloc 419,200 |
| [Blossom](../zcash-tech/blossom)<br />Blocs plus rapides, environ 75 secondes, et débit supérieur | 11 décembre 2019<br />Bloc 653,600 |
| [Heartwood](../zcash-tech/heartwood)<br />Récompenses de minage protégées et clients allégés (FlyClient) | 16 juillet 2020<br />Bloc 903,000 |
| [Canopy](../zcash-tech/canopy)<br />Le fonds de développement, le premier halving et la mise hors service du pool Sprout | 18 novembre 2020<br />Bloc 1,046,400 |
| [NU5](../zcash-tech/nu5)<br />Le pool Orchard sur Halo 2 (sans configuration de confiance), les adresses unifiées et les transactions v5 | 31 mai 2022<br />Bloc 1,687,104 |
| [NU6](../zcash-tech/nu6)<br />Le coffre de blocage différé du fonds de développement et une nouvelle répartition du financement du développement | 23 novembre 2024<br />Bloc 2,726,400 |
| [NU6.1](../zcash-tech/nu6-1)<br />Gouvernance de ce financement par la communauté et les détenteurs de jetons | 24 novembre 2025<br />Bloc 3,146,400 |
| [NU6.2](../zcash-tech/nu6-2)<br />Un correctif d’urgence qui a corrigé le circuit Orchard | 3 juin 2026<br />Bloc 3,364,600 |
| [Ironwood (NU6.3)](../zcash-tech/ironwood)<br />Le pool Ironwood et un sas comptable public permettant à chacun d’auditer l’offre | 28 juillet 2026<br />Bloc 3,428,143 |
| [NU7](../zcash-tech/nu7)<br />Blocs de 25 secondes (ZIP 218), recyclage des frais NSM (ZIP 235+237), retrait de Sprout (ZIP 2003) | 6 novembre 2026<br />Bloc 3,543,405 |
| [NU8](../zcash-tech/nu8)<br />Adresses transparentes post-quantiques avec signatures Bonsai (ZIP 273+274), aucun nouveau dépôt dans Sapling (ZIP 219), transactions v7 (ZIP 248) | 17 décembre 2026<br />Bloc 3,685,000 |

</div>

Les dates sont indiquées en UTC. Certains tableaux de bord les affichent en heure locale : il s’agit du même bloc et du même instant. Le déclencheur fixe de chaque mise à niveau est sa hauteur de bloc d’activation, et non la date du calendrier.

### État de NU8

NU8 a été activé sur Mainnet à la hauteur **3,685,000** ([ZIP 280](https://zips.z.cash/zip-0280), toujours à l’état de brouillon) le **17 décembre 2026** (03:33 UTC ; la soirée du 16 décembre dans les fuseaux horaires des États-Unis). Les versions des nœuds sans prise en charge de NU8 sur Mainnet ont cessé de fonctionner avant la hauteur d’activation ; consultez la page [NU8](../zcash-tech/nu8) pour connaître les changements et savoir quoi mettre à niveau. ID de branche du consensus : `0x42E13092`.

## Fonctionnement d’une mise à niveau du réseau

- **Hauteur d’activation.** Chaque mise à niveau s’active à une hauteur de bloc précise, afin que tous les nœuds changent de règles au même bloc. La date du calendrier n’est qu’une estimation de la date à laquelle ce bloc sera atteint.
- **ID de branche.** Chaque mise à niveau possède un ID de branche du consensus auquel les transactions sont signées ; une transaction créée pour une mise à niveau n’est donc pas valide sous une autre ([ZIP 200](https://zips.z.cash/zip-0200)).
- **Les opérateurs de nœuds doivent effectuer la mise à niveau.** Un nœud qui n’est pas mis à niveau avant l’activation continue de suivre les anciennes règles et se déconnecte du réseau. Consultez [Nœuds complets](/zcash-tech/full-nodes).
- **La plupart des utilisateurs n’ont qu’à mettre à jour leur portefeuille.** Les applications de portefeuille prennent en charge les nouvelles règles des transactions. Vos fonds et vos adresses restent les mêmes.
## NU7

NU7 a été activé sur Mainnet au bloc **3,543,405** le 6 novembre 2026 ([ZIP 259](https://zips.z.cash/zip-0259)). Son ID de branche du consensus est `0x77190ad9`. Pour suivre la chaîne après l’activation, un nœud doit exécuter la version Zebra 7.0.0 ou ultérieure, ou Zakura 1.7.0 ou ultérieure.

Ce que déploie NU7 (ZIP 259) :

- **Blocs de 25 secondes** ([ZIP 218](https://zips.z.cash/zip-0218)) : un bloc toutes les 25 secondes au lieu de 75, avec un tiers de la récompense par bloc. L’émission quotidienne reste à peu près identique.
- **Suppression des frais et mécanisme de durabilité du réseau** ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)) : 60 % des frais de transaction de chaque bloc sortent de la circulation et sont comptabilisés dans un solde qui sera réémis par les récompenses de bloc à partir du bloc 8,939,664.
- **Fin des transactions de version 4** ([ZIP 2003](https://zips.z.cash/zip-2003)). Les blocs cessent également d’accepter Sprout JoinSplits (ZIP 218).
- **Flux de financement** ([ZIP 214](https://zips.z.cash/zip-0214) révision 3, [ZIP 2008](https://zips.z.cash/zip-2008)) : les deux flux de financement du développement sont prolongés jusqu’après le troisième halving de NU7, et un nouveau bénéficiaire est ajouté au flux Zcash Community Grants.
- Limites du nombre d’actions protégées par bloc et élargissement de la fenêtre de calcul de la difficulté (de 17 à 102 blocs).

NU7 n’inclut pas [Zcash Actifs protégés](/zcash-tech/zcash-shielded-assets) : ZIP 259 ne mentionne pas ZIP 226 ni ZIP 227. Pour connaître les chiffres qui sous-tendent le nouveau calendrier des blocs, consultez [Zcash Politique monétaire](/start-here/zcash-monetary-policy).
## NU8

NU8 a été activé sur Mainnet au bloc **3,685,000** le 17 décembre 2026 ([ZIP 280](https://zips.z.cash/zip-0280)). Son ID de branche du consensus est `0x42E13092`. Il avait été activé auparavant sur le Testnet public, à la hauteur **4,726,000** (11 décembre 2026).

Ce que déploie NU8 (ZIP 280) :

- **Adresses transparentes Bonsai** ([ZIP 273](https://zips.z.cash/zip-0273), [ZIP 274](https://zips.z.cash/zip-0274)) : les coins transparents envoyés à ce nouveau type d’adresse sont dépensés avec des signatures fondées sur le hachage, que les attaques quantiques connues ne peuvent pas casser. Les anciennes adresses transparentes continuent de fonctionner comme aujourd’hui.
- **Aucune nouvelle valeur dans Sapling** ([ZIP 219](https://zips.z.cash/zip-0219)) : le pool ne permet plus que les sorties. Les coins Sapling existants restent dépensables.
- **Format de transaction extensible v7** ([ZIP 248](https://zips.z.cash/zip-0248)) avec des frais explicites ([ZIP 2002](https://zips.z.cash/zip-2002)) ; les formats v5 et v6 restent valides.
- **Financement** ([ZIP 1018](https://zips.z.cash/zip-1018)) : le flux de Zcash Community Grants est transféré dans un coffre de blocage en vue d’un futur fonds consacré au développement et à la défense juridique.

Consultez [NU8, expliqué simplement](/zcash-tech/nu8) pour suivre le guide complet.
Consultez la chronologie [de l’évolution de la confidentialité](https://zechub.wiki/zcash-evolution) et [ZIP 259](https://zips.z.cash/zip-0259) pour obtenir tous les détails. Chronologie du forum : [NU7 Chronologie](https://forum.zcashcommunity.com/t/nu7-timeline/57655).

## Pages connexes

- [Zcash Propositions d’amélioration](/guides/zcash-improvement-proposals) : les ZIP qui définissent chaque mise à niveau
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy) : calendrier des blocs, émission et changements liés au NU7
- [Nœuds complets](/zcash-tech/full-nodes) : exécutez un nœud et maintenez-le à jour
- [Zcash Gouvernance](/zcash-community/zcash-governance) : comment les mises à niveau sont proposées et décidées
