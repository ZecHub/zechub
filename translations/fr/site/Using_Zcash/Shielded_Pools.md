<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Pools de valeur

## TL;DR

- Zcash comporte **cinq pools de valeur** : Transparent, Sprout, Sapling, Orchard et Ironwood.
- **Ironwood** est le pool protégé le plus récent. Il a été activé avec NU6.3 le 28 juillet 2026, au bloc 3 428 143, et c’est là que vont les nouvelles valeurs protégées.
- **Orchard** est **uniquement disponible pour les dépenses** : aucune nouvelle valeur ne peut y entrer, et les fonds qui s’y trouvent déjà peuvent être dépensés et migrés vers Ironwood.
- **Sapling** (adresses commençant par `zs`) est toujours accepté et largement pris en charge.
- **Sprout** est le pool protégé d’origine, datant de 2016. Les portefeuilles récents privilégient Sapling et Ironwood.
- Les adresses **transparentes** (`t...`) fonctionnent comme celles de Bitcoin : tout est public.
- Les transferts de valeur entre les pools sont publics et comptabilisés par le sas comptable. Les paiements les plus confidentiels restent dans un pool protégé.

## Qu’est-ce qu’un pool de valeur ?

Zcash conserve les fonds dans des systèmes comptables distincts appelés **pools de valeur**. Chaque pool a ses propres règles cryptographiques et ses propres propriétés de confidentialité. Le protocole suit la valeur présente dans chaque pool et vérifie chaque transfert entre eux, afin qu’un bogue dans un pool ne puisse pas créer de pièces dans un autre.

| Pool | Confidentialité | Remarques |
| --- | --- | --- |
| Transparent | Aucune | Public, comme Bitcoin. Les adresses commencent par `t`. |
| Sprout | Protégé | Le pool d’origine, lancé le 28 octobre 2016. |
| Sapling | Protégé | Introduit le 28 octobre 2018. Les adresses commencent par `zs`. |
| Orchard | Protégé | Activé le 31 mai 2022 avec NU5. Uniquement disponible pour les dépenses depuis Ironwood. |
| Ironwood | Protégé | Activé le 28 juillet 2026 avec NU6.3. C’est là que vont les nouvelles valeurs protégées. |

Vous choisissez rarement vous-même un pool. Une **adresse unifiée** (`u1...`) regroupe plusieurs destinataires, et votre portefeuille sélectionne le pool approprié pour chaque paiement.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Figure 1 : Les trois pools protégés (Sprout, Sapling et Orchard) jusqu’au 29 octobre 2025, avant l’activation de Ironwood

## Les pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood a été activé le 28 juillet 2026 au bloc 3 428 143 dans le cadre de la mise à niveau du réseau NU6.3.

Il existe parce qu’une vulnérabilité a été découverte dans le système de preuve de Orchard en mai 2026. Rien n’indique qu’elle ait jamais été exploitée, mais cette faille signifiait que les preuves seules ne pouvaient pas démontrer la solidité de l’offre protégée. Plutôt que de corriger le problème dans le pool existant, le réseau en a créé un nouveau, avec un circuit corrigé, et a transféré la valeur par un sas comptable qui comptabilise publiquement chaque pièce. Cette comptabilité rétablit la garantie que l’offre protégée est entièrement couverte.

Ironwood réutilise le modèle Action de Orchard et les preuves Halo 2 : son utilisation au quotidien est donc identique. Deux nouveautés sont à noter :

- Les transactions utilisent le format v6.
- Les notes de Ironwood sont **récupérables après une attaque quantique** avec [ZIP 2005](https://zips.z.cash/zip-2005) : l’enregistrement on-chain d’une pièce reste récupérable si un futur ordinateur quantique vient à casser la cryptographie actuelle. Il s’agit d’une voie de récupération, et non d’une résistance quantique, et cela ne s’applique pas aux pools plus anciens.

Vous n’avez pas besoin d’une nouvelle adresse. Consultez [Ironwood](/zcash-tech/ironwood) pour en savoir plus sur la mise à niveau elle-même.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Figure 2 : Le pool Orchard jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Orchard a été activé le 31 mai 2022 avec la mise à niveau du réseau NU5. Il a introduit un protocole protégé sans configuration de confiance, fondé sur les **Actions** plutôt que sur des entrées et sorties protégées distinctes, et est devenu le principal pool utilisé par les adresses unifiées.

Depuis l’activation de Ironwood, **Orchard est uniquement disponible pour les dépenses**. Aucune nouvelle valeur ne peut y entrer. Les fonds qui s’y trouvent déjà peuvent toujours être dépensés, et sont transférés vers Ironwood par le sas comptable. Les portefeuilles s’occupent du transfert, et la plupart vous permettent d’en contrôler le rythme. Chaque transfert depuis Orchard révèle son montant sur la blockchain : la manière dont un portefeuille répartit les fonds et programme les transferts a donc une incidence sur la confidentialité.

Si vous détenez des fonds dans Orchard, consultez [Ironwood](/zcash-tech/ironwood) pour savoir ce que cette migration implique concrètement.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Figure 3 : Le pool Sapling jusqu’au 29 octobre 2025, avant l’activation de Ironwood

[Sapling](https://z.cash/upgrade/sapling) a été introduit le 28 octobre 2018. Il a rendu les transactions protégées assez rapides pour un usage courant, alors que les transactions Sprout étaient lentes et nécessitaient beaucoup de ressources.

Les nouveautés apportées par Sapling :

- Une création beaucoup plus rapide des transactions protégées.
- Des clés pour lecture seule, qui vous permettent de montrer les activités entrantes et sortantes sans révéler votre clé de dépense.
- Des clés distinctes permettant aux portefeuilles matériels de signer des transactions protégées.

Les adresses Sapling commencent par `zs`. Sapling n’est pas concerné par le fait que Orchard soit uniquement disponible pour les dépenses : il accepte toujours des fonds, et les portefeuilles protégés le prennent en charge.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Figure 4 : Le pool Sprout jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Sprout était le premier protocole de confidentialité à divulgation nulle de connaissance, ouvert et sans permission. Il a été lancé le 28 octobre 2016, et ses adresses commencent par `zc`. Son nom soulignait que le logiciel était jeune et encore en développement.

Sprout était également le pool utilisé pendant la [période de minage à démarrage lent](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), qui a façonné la distribution initiale de ZEC.

Avec le développement de l’utilisation des pools protégés, Sprout s’est révélé lent et limité en matière de confidentialité et de mise à l’échelle, ce qui a conduit à la mise à niveau Sapling. Si vous détenez encore des fonds dans Sprout, transférez-les vers un pool plus récent à l’aide d’un portefeuille compatible.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Figure 5 : Le pool Transparent jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Le pool transparent n’offre aucune confidentialité. Ses adresses commencent par `t`, et ses transactions fonctionnent comme celles de Bitcoin : prise en charge des signatures multiples, adresses publiques, et identité de chaque expéditeur et destinataire ainsi que montant visibles sur la blockchain.

De nombreux exchanges centralisés utilisent des adresses transparentes pour les dépôts et retraits de ZEC : tout paiement passant par l’une de ces adresses est donc public de ce côté-là. La création de transactions protégées nécessite davantage de calculs que celle de transactions transparentes, ce qui explique pourquoi certains services choisissent encore des adresses transparentes.

## Transférer de la valeur entre les pools

| Transfert | Nom | Confidentialité |
| --- | --- | --- |
| D’un pool protégé à un autre pool protégé | z à z | Le plus confidentiel. L’expéditeur, le destinataire et le montant restent cachés. |
| D’un pool protégé vers un pool transparent | Déprotection | Le montant et l’adresse transparente du destinataire sont visibles on-chain. |
| D’un pool transparent vers un pool protégé | Protection | Le côté transparent est visible, tout comme le montant transféré. |
| D’un pool transparent à un autre pool transparent | t à t | Entièrement public. |

Pour une confidentialité renforcée, conservez vos fonds dans un pool protégé et effectuez des transferts d’un pool protégé à un autre dès que possible.

## De Orchard à Ironwood

Orchard n’accepte plus de nouveaux dépôts, et la valeur qui s’y trouvait déjà est transférée vers Ironwood par le sas comptable. Vous pouvez suivre les totaux sur [ironwood.live](https://ironwood.live/).

Voici ce que cela signifie pour vous :

1. **Les nouvelles activités protégées** vont automatiquement dans Ironwood. Vous n’avez rien à faire.
2. **Les fonds déjà présents dans Orchard** doivent migrer. Les portefeuilles compatibles avec Ironwood s’en chargent pour vous, généralement par étapes.
3. **Sapling n’est pas concerné.** Seul Orchard a été fermé aux nouveaux dépôts.
4. **Le sas comptable comptabilise chaque transfert**, ce qui permet de montrer qu’aucune pièce n’a été créée en cours de route.

> **Un point de vigilance concernant la confidentialité.** Le sas comptable publie le *montant* transféré entre les pools, ainsi que la hauteur du bloc. L’expéditeur et le destinataire restent cachés, mais un montant distinctif peut être associé à vous. C’est pourquoi les portefeuilles migrent les fonds par étapes, en utilisant des montants standard plutôt qu’en transférant un solde en une seule somme reconnaissable. Laissez votre portefeuille définir le rythme, et envisagez d’utiliser Tor ou un VPN afin que votre adresse IP ne soit pas associée aux montants transférés.

Consultez [Le sas comptable](/zcash-tech/the-turnstile) pour savoir comment fonctionne la comptabilité.

## Erreurs courantes

- **Envoyer des fonds d’une adresse t vers une autre adresse t.** Tout est public. Protégez d’abord vos fonds.
- **Penser que Orchard accepte toujours des fonds.** Il est uniquement disponible pour les dépenses depuis le 28 juillet 2026. La valeur peut en sortir, mais aucune nouvelle valeur ne peut y entrer.
- **Confondre Sapling et les adresses unifiées.** Les adresses Sapling commencent par `zs`. Les adresses unifiées commencent par `u1` et regroupent plusieurs destinataires : le pool dans lequel votre paiement arrive dépend donc des destinataires associés à l’adresse.
- **Laisser des fonds dans Sprout.** Transférez-les vers un pool plus récent.
- **S’attendre à ce qu’une migration soit invisible.** Le montant transféré par le sas comptable est public, même si l’expéditeur et le destinataire ne le sont pas.
- **Penser que la protection garantit une confidentialité totale.** L’opération de protection est visible on-chain. En revanche, les opérations effectuées ensuite dans le pool protégé ne le sont pas.

## Pages associées

- [Ironwood](/zcash-tech/ironwood) : la mise à niveau qui a créé le pool le plus récent
- [Le sas comptable](/zcash-tech/the-turnstile) : comment les transferts de valeur entre les pools sont vérifiés
- [Portefeuilles](/using-zcash/wallets) : quels portefeuilles prennent en charge quels pools
- [Transactions](/using-zcash/transactions) : comment envoyer des transactions protégées
- [Acheter ZEC](/using-zcash/buying-zec) : obtenir ZEC avant de l’utiliser dans les pools
- [zk-SNARKs](/zcash-tech/zk-snarks) : la cryptographie derrière les pools protégés
- [Zcash Principes de base](/start-here/what-is-zec-and-zcash) : contexte sur la confidentialité de Zcash
