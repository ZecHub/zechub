<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU6.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU6

NU6 a été activée sur le réseau principal de Zcash au bloc 2,726,400 (23 novembre 2024 UTC).

> **Notice historique.** Cette page décrit NU6 telle qu’elle était lors de son activation le 23 novembre 2024. Des mises à niveau ultérieures du réseau ont pu modifier ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

NU6 est une mise à niveau du réseau Zcash [](../start-here/network-upgrades), déployée par [ZIP 253](https://zips.z.cash/zip-0253), qui a été activée sur le réseau principal en novembre 2024 au bloc 2,726,400. Il s’agit d’une mise à niveau monétaire et de financement du développement [](../start-here/development-fund) : elle a maintenu une part de la récompense de bloc destinée au développement après le halving de novembre 2024, créé une réserve dans le protocole dont l’utilisation future serait décidée par la communauté et renforcé les règles de comptabilisation des nouvelles ZEC. NU6 a été approuvée à la fois par Electric Coin Company et par Zcash Foundation.

## En bref

| | |
|---|---|
| **Activation** | Bloc 2,726,400 du réseau principal, 23 novembre 2024 (UTC) |
| **Déployée par** | [ZIP 253](https://zips.z.cash/zip-0253) |
| **Identifiant de branche du consensus** | c8e71055 |
| **Financement du développement** | 20 % de la récompense de bloc, répartis entre 8 % pour Zcash Community Grants et 12 % pour le coffre de réserve différée du fonds de développement ([ZIP 1015](https://zips.z.cash/zip-1015), [ZIP 2001](https://zips.z.cash/zip-2001)) |
| **Comptabilisation de l’offre** | Coinbase doit être équilibré exactement, afin qu’aucune ZEC ne puisse être détruite par une réclamation insuffisante ([ZIP 236](https://zips.z.cash/zip-0236)) |
| **Approuvée par** | Electric Coin Company et Zcash Foundation |
| **Remplacée par** | Le modèle NU6.1 (ZIP 1016), le 24 novembre 2025 |

## Pourquoi c’est important

Le [Fonds de développement](../zcash-tech/canopy) de Zcash devait prendre fin autour du halving de novembre 2024, le deuxième de son histoire. NU6 a maintenu ce financement, mais au lieu de remettre toutes les pièces à des bénéficiaires fixes, elle a réservé une part dans le protocole afin que la communauté puisse décider plus tard de son utilisation. Elle a également comblé une lacune comptable passée inaperçue, ce qui permet désormais de prévoir avec exactitude la quantité totale de ZEC qui existera.

## Analogie visuelle

Imaginez que NU6 soit un ménage qui verse une allocation fixe aux personnes qui construisent sa maison et sait que les paiements doivent prendre fin. Au lieu de cesser les paiements, NU6 répartit l’allocation : une partie continue d’être versée au comité de subventions communautaires, tandis qu’une autre est placée dans un coffre-fort familial dont les modalités d’accès n’ont pas encore été annoncées. L’argent y reste réservé jusqu’à ce que le ménage s’entende plus tard sur les règles d’ouverture du coffre : cet accord correspond à NU6.1.


## Ce que NU6 a changé

NU6 a continué de verser 20 % de la récompense de bloc au financement du développement après le halving de novembre 2024, selon une règle définie dans [ZIP 1015](https://zips.z.cash/zip-1015). Cette part de 20 % a été répartie de deux façons.

1. 8 % de la récompense de bloc sont versés à Zcash Community Grants (ZCG), qui finance des travaux réalisés par et pour la communauté.
2. 12 % sont versés dans un nouveau coffre de réserve intégré au protocole, destiné à une utilisation future décidée par la communauté.

Le reste de la récompense de bloc, ainsi que les frais de transaction, revient aux mineurs qui sécurisent le réseau. NU6 a également mis à jour les règles existantes concernant les flux de financement et le fonds de développement (ZIP 207 et ZIP 214) afin de les adapter à cette nouvelle structure.

![NU6 development-fund split: 20 percent of the block subsidy goes to development, with 8 percent to Zcash Community Grants and 12 percent into the Deferred Dev Fund Lockbox](/content-images/nu6-dev-fund-split-08bc73e317.webp)

## Le coffre de réserve différée

La part de 12 % est la nouveauté de NU6. Au lieu d’être versée à une adresse bénéficiaire, cette valeur est déposée directement dans un pool intégré au protocole, appelé coffre de réserve différée du fonds de développement et défini dans [ZIP 2001](https://zips.z.cash/zip-2001).

1. Le coffre de réserve est un nouveau type de flux de financement (DEFERRED_POOL), dans lequel la valeur de la récompense de bloc est versée au protocole lui-même, et non à une personne ou à une organisation.
2. Le réseau le comptabilise comme un solde distinct de pool de valeur de la chaîne, de la même manière qu’il comptabilise les soldes des pools protégés.
3. NU6 a délibérément créé le coffre de réserve, mais a laissé ouverte la question difficile : qui contrôle ces fonds et comment sont-ils débloqués ?

Cette question a ensuite trouvé sa réponse avec [NU6.1](../zcash-tech/nu6-1), qui a défini la gouvernance : il a maintenu le flux de 8 % de la récompense de bloc vers Zcash Community Grants et dirigé un flux de 12 % vers un fonds contrôlé par les détenteurs de pièces et alimenté par le coffre de réserve.

## Équilibrer les comptes

NU6 a également comblé une lacune comptable concernant la création de nouvelles ZEC, définie dans [ZIP 236](https://zips.z.cash/zip-0236). Les transactions Coinbase sont des transactions spéciales qui versent les nouvelles ZEC et les frais de chaque bloc.

1. Avant NU6, une transaction coinbase devait simplement ne pas réclamer plus que ce qui lui était dû. Un mineur pouvait réclamer moins que la totalité de la récompense, ce qui détruisait discrètement cette ZEC.
2. Après NU6, une transaction coinbase doit être équilibrée exactement : la valeur totale des sorties doit être égale à la récompense du mineur plus les frais, ni plus ni moins.
3. Puisque les mineurs ne peuvent plus réclamer moins que le montant dû et détruire accidentellement des ZEC, la quantité totale de ZEC qui existera peut désormais être prévue avec exactitude.

![Coinbase balancing before and after NU6: before, coinbase could under-claim and burn ZEC so supply was not exactly predictable. After, coinbase must balance exactly so issuance is exactly predictable](/content-images/nu6-coinbase-balance-0fa2394799.webp)

## Évolution du financement

NU6 est un chapitre d’une histoire plus longue sur la façon dont Zcash finance son fonctionnement.

1. Canopy (2020) a mis fin à la récompense initiale des fondateurs et créé le [fonds de développement](../start-here/development-fund).
2. NU6 (novembre 2024) a restructuré ce financement après le deuxième halving et créé le coffre de réserve différée du fonds de développement, en réservant une part de l’émission pour des subventions futures décidées par la communauté.
3. NU6.1 (2025) a répondu à la question laissée ouverte par NU6 — qui contrôle les fonds réservés ? — en maintenant 8 % de la récompense de bloc pour Zcash Community Grants et en dirigeant 12 % vers un fonds contrôlé par les détenteurs de pièces et alimenté par le coffre de réserve.

![How Zcash funding evolved: Canopy created the development fund, NU6 set up the lockbox, and NU6.1 set the rules for who controls it](/content-images/nu6-funding-timeline-2427db58c0.webp)

## Erreurs courantes

- **Penser que NU6 a modifié la politique monétaire.** Le calendrier d’émission et celui des halving n’ont pas été modifiés ; NU6 a changé le bénéficiaire d’une part de la récompense, et non la quantité de nouvelles ZEC émises.
- **Confondre le coffre de réserve avec le portefeuille d’une fondation.** Le coffre de réserve différée du fonds de développement est un pool de valeur de la chaîne suivi par le consensus, et non une adresse à partir de laquelle quelqu’un peut dépenser.
- **Supposer que NU6.1 et NU6 sont la même mise à niveau.** NU6 a créé la réserve ; NU6.1 a décidé qui la contrôle : 8 % pour ZCG et 12 % pour un fonds contrôlé par les détenteurs de pièces.
- **Croire que la règle d’équilibre exact (ZIP 236) modifie les pièces des utilisateurs.** Elle s’applique aux transactions coinbase — les versements de l’émission par bloc — et non aux soldes existants ni aux transactions ordinaires.
- **Croire que la part de 20 % consacrée au développement est nouvelle.** Un financement du développement de 20 % existait depuis Canopy ; NU6 l’a maintenu après le halving et l’a réparti entre 8 % ZCG et 12 % dans le coffre de réserve.


## Situation actuelle du financement

La répartition de NU6 a été remplacée par le modèle [NU6.1](/zcash-tech/nu6-1) ([ZIP 1016](https://zips.z.cash/zip-1016)) : 8 % de la récompense de bloc pour Zcash Community Grants et 12 % pour un fonds contrôlé par les détenteurs de pièces et alimenté par le coffre de réserve. Selon la page NU6.1, ces règles resteront en vigueur jusqu’au troisième halving de Zcash.

Le modèle fait toujours l’objet de débats. En octobre 2026, un projet de ZIP a proposé de rediriger le flux de 8 % Zcash Community Grants vers le mécanisme de durabilité du réseau (ZIP 237). Au 27 octobre 2026, la proposition était en discussion et aucune décision n’avait été prise ([Unchained](https://unchainedcrypto.com/zcash-developers-split-over-where-grants-programs-8-block-share-should-go/)).

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Récompense de bloc | Les nouvelles ZEC créées avec chaque bloc miné |
| Transaction Coinbase | La transaction spéciale qui verse la récompense et les frais d’un bloc |
| Coffre de réserve différée du fonds de développement | Une réserve intégrée au protocole qui conserve une part de l’émission pour une utilisation future décidée par la communauté |
| Zcash Community Grants (ZCG) | Un comité qui finance des travaux réalisés par et pour la communauté Zcash |
| Identifiant de branche du consensus | L’identifiant utilisé par les nœuds pour déterminer les règles de mise à niveau suivies par un bloc |
| Mise à niveau du réseau (NU) | Une modification coordonnée des règles de consensus de Zcash, activée à une hauteur de bloc définie |

## Questions fréquentes

<FaqItem q="Does NU6 change my ZEC or my privacy?">

Non. NU6 concerne le financement du développement et la comptabilisation de l’émission, et non vos transactions ou votre confidentialité. Vos fonds et vos transactions protégées ne sont pas affectés.

</FaqItem>

<FaqItem q="Where does the funding come from?">

De la récompense de bloc, les nouvelles ZEC émises lors du minage des blocs. Une part de 20 % est affectée au développement au lieu d’être entièrement versée aux mineurs.

</FaqItem>

<FaqItem q="What is the lockbox for?">

Elle réserve une part de l’émission dans le protocole afin que la communauté puisse décider plus tard de son utilisation. NU6 a constitué la réserve, et NU6.1 a défini les règles déterminant qui la contrôle.

</FaqItem>

<FaqItem q="Does the exact-balance rule change my coins?">

Non. Elle exige simplement que la transaction coinbase de chaque bloc verse exactement le montant qui lui est dû. Elle concerne la comptabilisation des nouvelles émissions, et non les soldes existants.

</FaqItem>

<FaqItem q="What technically defines NU6?">

NU6 est déployée par ZIP 253, qui définit son activation sur le réseau principal au bloc 2,726,400 ainsi que son identifiant de branche du consensus. Les changements apportés au consensus proviennent de ZIP 236, ZIP 1015 et ZIP 2001, avec des mises à jour de ZIP 207 et de ZIP 214 pour les adapter.

</FaqItem>

<FaqItem q="How is NU6 different from NU6.1?">

NU6 a restructuré le financement et créé le coffre de réserve. NU6.1 a décidé qui contrôle les fonds du coffre et comment la part réservée est répartie.

</FaqItem>

## Vérifiez votre compréhension

**NU6 a créé le coffre de réserve différée du fonds de développement sans préciser qui le contrôle. Pourquoi une mise à niveau créerait-elle une réserve tout en reportant délibérément sa gouvernance ?**

La création de la réserve a garanti qu’une part de l’émission serait mise de côté dans le protocole au lieu d’être versée à des bénéficiaires fixes. Décider qui contrôle ces fonds et comment ils sont débloqués est une question de gouvernance plus difficile. NU6 a délibérément laissé cette question ouverte, et NU6.1 y a répondu : 8 % de la récompense de bloc continuent d’être versés à Zcash Community Grants, et 12 % vont à un fonds contrôlé par les détenteurs de pièces et alimenté par le coffre de réserve.

## Ressources

- [ZIP 253 : Déploiement de la mise à niveau du réseau NU6](https://zips.z.cash/zip-0253)
- [ZIP 236 : Les blocs doivent être équilibrés exactement](https://zips.z.cash/zip-0236)
- [ZIP 1015 : Répartition de la récompense de bloc pour le financement indirect du développement](https://zips.z.cash/zip-1015)
- [ZIP 2001 : Flux de financement du coffre de réserve](https://zips.z.cash/zip-2001)
- [Mise à niveau du réseau 6 (NU6)](https://z.cash/upgrade/nu6/)

## Voir aussi

- [Zcash Mises à niveau du réseau](../start-here/network-upgrades)
- [Fonds de développement](../start-here/development-fund)
- [Zcash Politique monétaire](../start-here/zcash-monetary-policy)
- [NU6.1](../zcash-tech/nu6-1)
- [NU6.2](../zcash-tech/nu6-2)
- [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash)

## Pages associées

| Page | Pourquoi elle est associée |
|---|---|
| [Canopy](./Canopy.md) | a créé le fonds de développement restructuré par NU6 |
| [NU6.1](./NU6_1.md) | a décidé qui contrôle les fonds du coffre de réserve |
| [NU6.2](./NU6_2.md) | la mise à niveau Orchard de réparation d’urgence de la même série |
| [Fonds de développement](../start-here/development-fund) | l’historique du financement à l’origine de la part de 20 % |

---

Série : index des [Mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [NU5](../zcash-tech/nu5) · Suivant : [NU6.1](../zcash-tech/nu6-1)
