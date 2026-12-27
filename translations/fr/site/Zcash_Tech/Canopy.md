<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Canopy

Canopy a été activé sur le réseau principal de Zcash au bloc 1,046,400 (18 novembre 2020 UTC).

> **Archive historique.** Cette page décrit Canopy tel qu’il était au moment de son activation, le 18 novembre 2020. Des mises à niveau ultérieures du réseau ont pu modifier ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

Canopy est la cinquième mise à niveau du réseau de Zcash, également appelée mise à niveau du réseau 4 (NU4). Elle est déployée par [ZIP 251](https://zips.z.cash/zip-0251) et a été activée au bloc 1,046,400 du réseau principal le 18 novembre 2020 (UTC), au même moment que le premier halving de la récompense de bloc de Zcash. Canopy était principalement une mise à niveau de gouvernance et de politique monétaire. Elle a mis fin à la récompense initiale des fondateurs et lancé le nouveau Fonds de développement de Zcash, qui finance Electric Coin Company, Zcash Foundation et des bénéficiaires indépendants de subventions. La politique qui sous-tend ce fonds est issue d’un long processus de gouvernance communautaire mené en 2019.

## En bref

| | |
|---|---|
| **Activation** | Bloc 1,046,400 du réseau principal, 18 novembre 2020 (UTC) |
| **Autre nom** | Mise à niveau du réseau 4 (NU4), cinquième mise à niveau du réseau de Zcash |
| **Déployée par** | [ZIP 251](https://zips.z.cash/zip-0251) |
| **Changement principal** | Remplacement de la récompense des fondateurs par le Fonds de développement |
| **Part du fonds** | 20 % de chaque récompense de bloc ; les mineurs conservent 80 % |
| **Répartition du fonds** | 35 % Bootstrap (ECC), 25 % Zcash Foundation, 40 % pour les subventions majeures |
| **Pool Sprout** | Aucune nouvelle valeur ne peut y être ajoutée à partir de ce bloc. Depuis NU7 (6 novembre 2026), les ZEC qui s’y trouvent ne peuvent plus être dépensées |

## Pourquoi c’est important

Zcash finance son propre développement à partir des récompenses de bloc, car aucune entreprise ne la soutient. La récompense des fondateurs, qui a financé ses premières années, devait prendre fin au premier halving. Canopy l’a remplacée : une part fixe de chaque récompense de bloc était versée dans un Fonds de développement, dont les bénéficiaires étaient définis. Ce modèle a été affiné par les mises à niveau ultérieures, jusqu’à [NU6.1](/zcash-tech/nu6-1).

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## Le Fonds de développement

Canopy a mis fin à la récompense initiale des fondateurs et l’a remplacée par le Fonds de développement de Zcash. Le changement a pris effet au même bloc que le premier halving de Zcash, lorsque la récompense de bloc est passée de 6.25 ZEC à 3.125 ZEC. Les mineurs ont donc vu leur récompense diminuer de moitié le jour même où une nouvelle part de cette récompense réduite a commencé à financer le développement.

Le fonds devait fonctionner pendant quatre ans, du premier halving en novembre 2020 au deuxième halving en 2024. La politique convenue a été consignée dans [ZIP 1014](https://zips.z.cash/zip-1014). Le mécanisme de consensus qui transfère effectivement les fonds est le mécanisme de flux de financement : [ZIP 207](https://zips.z.cash/zip-0207) a introduit la méthode générale permettant d’affecter une partie de la subvention de bloc à des bénéficiaires définis, tandis que [ZIP 214](https://zips.z.cash/zip-0214) a établi les règles précises et les adresses des bénéficiaires du Fonds de développement.

## Répartition des fonds

Le Fonds de développement reçoit 20 % de chaque récompense de bloc. Les mineurs conservent les 80 % restants. Les 20 % sont ensuite répartis entre trois bénéficiaires, conformément à ZIP 1014.

1. 35 % pour le projet Bootstrap, l’organisation mère de Electric Coin Company.
2. 25 % pour Zcash Foundation.
3. 40 % pour les subventions majeures, qui financent des travaux indépendants et sont administrées par Zcash Foundation. Les subventions majeures sont ensuite devenues Zcash Community Grants (ZCG).

Rapportées à la récompense de bloc entière plutôt qu’au seul fonds, ces parts correspondent à 7 % pour Electric Coin Company, 5 % pour Zcash Foundation et 8 % pour les subventions majeures. Les deux façons de les exprimer donnent les mêmes chiffres.

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Le changement concernant le pool Sprout

Canopy a également commencé à retirer progressivement le plus ancien pool protégé. Sprout était le premier pool protégé de Zcash, et Canopy a commencé à le mettre progressivement hors service au moyen de [ZIP 211](https://zips.z.cash/zip-0211).

Depuis l’activation de Canopy, aucune nouvelle valeur ne peut être ajoutée au pool Sprout. En termes techniques, le champ vpub_old de chaque JoinSplit doit être égal à zéro. Les fonds déjà présents dans Sprout peuvent toujours être retirés : personne n’en perd l’accès, mais le pool ne peut désormais que diminuer. C’était une première étape vers l’abandon du pool Sprout historique au profit de pools protégés plus récents. NU7 a ensuite rendu les ZEC encore présents dans Sprout impossibles à dépenser ; consultez [Sprout](/zcash-tech/sprout).

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Les compléments techniques

En plus des changements de financement, Canopy a inclus deux ZIP techniques de moindre ampleur. [ZIP 212](https://zips.z.cash/zip-0212) a modifié la façon dont un destinataire dérive le secret éphémère Sapling, en le dérivant du texte clair de la note. [ZIP 215](https://zips.z.cash/zip-0215) a défini des règles explicites de validation des signatures Ed25519, afin que chaque nœud s’accorde précisément sur les signatures considérées comme valides.

## Explication centrale

Zcash finance son propre développement à partir des récompenses de bloc, car aucune entreprise ne la soutient. La récompense des fondateurs a couvert les premières années et devait prendre fin au premier halving ; un mécanisme de remplacement devait donc être en place avant cette échéance. Canopy a joué ce rôle : ZIP 207 a introduit le mécanisme général de flux de financement, qui affecte une partie de la subvention de bloc à des adresses de bénéficiaires définies, et ZIP 214 a établi les règles et adresses précises du Fonds de développement. Rapportées à la récompense entière plutôt qu’au seul fonds, les parts correspondent à 7 % ECC, 5 % Zcash Foundation et 8 % pour les subventions majeures : les mêmes chiffres, exprimés de deux façons.

Canopy a également amorcé le retrait progressif de Sprout, le plus ancien pool protégé de Zcash : dès l’activation, le champ vpub_old de chaque JoinSplit devait être égal à zéro, de sorte que la valeur pouvait sortir de Sprout, mais jamais y entrer de nouveau.

## Analogie visuelle

Canopy marque la fin de la période où les fondateurs d’une jeune entreprise se versent un salaire et le passage à une constitution : à partir de ce bloc, 20 centimes de chaque dollar créé par le réseau sont réservés à son entretien et répartis entre trois services selon la proportion 35/25/40. Au même moment, l’ancien entrepôt (Sprout) est fermé aux nouveaux dépôts : chacun peut encore récupérer ses biens, mais rien de nouveau ne peut y être entreposé.

## Pour aller plus loin

Le flux de financement est imposé par le consensus, et non par la confiance : les nœuds rejettent les blocs dont la transaction coinbase ne verse pas aux bénéficiaires définis les parts prévues. Canopy a délibérément été activé au bloc du halving : les mineurs ont ainsi vu leur récompense diminuer de moitié au moment même où une nouvelle part de cette récompense réduite commençait à financer le développement. ZIP 212 a modifié la façon dont le secret éphémère Sapling est dérivé (à partir du texte clair de la note), et ZIP 215 a défini des règles explicites d’acceptation des signatures Ed25519 afin que chaque nœud les valide de manière identique — de petites modifications qui ont éliminé des catégories entières d’ambiguïtés liées au consensus.

## Erreurs fréquentes

- **Penser que Canopy correspond au halving lui-même.** Ils ont été activés au même bloc, mais il s’agit de changements distincts : ZIP 251 (Canopy) d’un côté, le calendrier d’émission de l’autre.
- **Penser que les 20 % sont prélevés sur la nouvelle part des mineurs.** Les mineurs ont conservé 80 % ; le fonds reçoit 20 % de la récompense de bloc.
- **Supposer que les fonds de Sprout ont été gelés ou détruits.** Les retraits restent possibles : seuls les nouveaux dépôts ont été interrompus.
- **Considérer que « 35/25/40 du fonds » et « 7/5/8 de la récompense » décrivent des répartitions différentes.** Ce sont les mêmes chiffres, calculés sur des bases différentes.
- **Qualifier Canopy de mise à niveau cryptographique.** Elle concernait principalement la gouvernance et la politique monétaire ; les ZIP techniques n’apportaient que des ajustements mineurs.


## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Récompense des fondateurs | Le modèle de financement initial qui a financé les premières années de développement de Zcash et devait prendre fin au premier halving |
| Fonds de développement | La part de 20 % de chaque récompense de bloc que Canopy a affectée au développement jusqu’au deuxième halving |
| Récompense de bloc (subvention) | Les nouveaux ZEC créés et distribués lors du minage de chaque bloc |
| Halving | Événement programmé au cours duquel la récompense de bloc est réduite de moitié |
| Flux de financement | Le mécanisme de consensus (ZIP 207) qui affecte une partie de la subvention de bloc à des adresses de bénéficiaires définies |
| Pool Sprout | Le pool protégé d’origine de Zcash, qui a cessé d’accepter de nouvelles valeurs avec Canopy |

## Questions fréquentes

<FaqItem q="Does Canopy change my ZEC or my privacy?">

Non. Canopy concerne le financement du développement ainsi que quelques règles techniques. Vos soldes et vos transactions protégées ne sont pas affectés.

</FaqItem>

<FaqItem q="Did Canopy cut the block reward?">

Canopy a été activé au même bloc que le premier halving de Zcash, qui a fait passer la récompense de 6.25 ZEC à 3.125 ZEC. Le halving fait partie de la politique monétaire de Zcash. Canopy avait pour rôle de décider de l’utilisation d’une part de cette récompense réduite.

</FaqItem>

<FaqItem q="What is the Development Fund for?">

Il finance les personnes qui développent Zcash. Les fonds sont versés à Electric Coin Company (par l’intermédiaire du projet Bootstrap), à Zcash Foundation et aux subventions majeures, qui soutiennent des travaux indépendants.

</FaqItem>

<FaqItem q="Can I still use funds in the Sprout pool?">

Plus maintenant. Après Canopy, vous pouviez toujours retirer les fonds déjà présents dans Sprout, mais pas y ajouter de nouvelle valeur. NU7 a été activé le 6 novembre 2026 et rejette les transactions de version 4, seul format permettant de dépenser les Sprout ; les ZEC encore présents dans le pool ne peuvent donc plus être dépensés. Consultez [Sprout](/zcash-tech/sprout).

</FaqItem>

<FaqItem q="Is the Development Fund permanent?">

Non. Il devait fonctionner pendant quatre ans, du premier halving en novembre 2020 au deuxième halving en 2024, afin de laisser à la communauté le temps d’évaluer son fonctionnement avant de le réexaminer.

</FaqItem>

<FaqItem q="How does Canopy relate to NU6 and NU6.1?">

Canopy a établi la répartition du financement entre trois bénéficiaires et le mécanisme de flux de financement. Des mises à niveau ultérieures, notamment NU6 et NU6.1, ont réexaminé et remanié le Fonds de développement bâti sur ces fondations.

</FaqItem>

## Vérifiez votre compréhension

**Canopy a été activé exactement au même bloc que le premier halving de Zcash. Pourquoi ce calendrier a-t-il été choisi, et qu’est-ce qui serait arrivé au financement du développement sans Canopy ?**

La récompense initiale des fondateurs devait prendre fin au premier halving. Sans Canopy, la totalité de la récompense de bloc réduite après le halving aurait été versée aux mineurs, sans financement du développement au niveau du protocole. Canopy a remplacé la récompense des fondateurs par le Fonds de développement à ce bloc précis, ce qui a permis de poursuivre le financement sans interruption.

## Ressources

- [ZIP 251 : Déploiement de la mise à niveau du réseau Canopy](https://zips.z.cash/zip-0251)
- [ZIP 1014 : Création d’un fonds de développement pour ECC, ZF et les subventions majeures](https://zips.z.cash/zip-1014)
- [ZIP 207 : Flux de financement](https://zips.z.cash/zip-0207)
- [ZIP 214 : Règles de consensus pour un fonds de développement de Zcash](https://zips.z.cash/zip-0214)
- [ZIP 211 : Désactivation de l’ajout de nouvelles valeurs au pool de valeur de la chaîne Sprout](https://zips.z.cash/zip-0211)
- [Canopy Mise à niveau du réseau](https://z.cash/upgrade/canopy/)

## Voir aussi

- [Zcash Mises à niveau du réseau](/start-here/network-upgrades)
- [Fonds de développement](/start-here/development-fund)
- [Zcash Politique monétaire](/start-here/zcash-monetary-policy)
- [Pools protégés](/using-zcash/shielded-pools)
- [NU6.1](/zcash-tech/nu6-1)
- [Zcash Gouvernance](/zcash-community/zcash-governance)

## Pages connexes

- [Sprout](./Sprout.md) — le pool Canopy fermé aux nouveaux dépôts
- [Heartwood](./Heartwood.md) — la mise à niveau précédente de la série
- [NU5](./NU5.md) — la mise à niveau suivante, qui a lancé Orchard
- [NU6.1](./NU6_1.md) — le perfectionnement le plus récent du financement du développement

---

Série : [Index des mises à niveau du réseau](/start-here/network-upgrades) · Précédente : [Heartwood](/zcash-tech/heartwood) · Suivante : [NU5](/zcash-tech/nu5)
