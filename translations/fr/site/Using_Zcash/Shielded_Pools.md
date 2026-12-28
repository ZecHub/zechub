<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Shielded_Pools.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Pools de valeur 

## En bref

- Zcash possède **cinq pools de valeur** : Transparent, Sprout, Sapling, Orchard et Ironwood.
- **Ironwood** est le pool protégé le plus récent. Il a été activé avec NU6.3 le 28 juillet 2026, au bloc 3 428 143, et les nouvelles valeurs protégées y sont versées.
- **Orchard** est réservé aux dépenses : aucune nouvelle valeur ne peut y entrer, et les fonds qui s’y trouvent peuvent être dépensés et migrés vers Ironwood.
- **Sapling** (adresses commençant par `zs`) est toujours accepté et largement pris en charge.
- **Sprout** est le pool protégé d’origine, datant de 2016. Les portefeuilles les plus récents se concentrent sur Sapling et Ironwood.
- Les adresses **Transparent** (`t...`) fonctionnent comme celles de Bitcoin : tout est public.
- Les transferts de valeur entre les pools sont publics et comptabilisés par le sas comptable. Les paiements les plus confidentiels restent dans un pool protégé.

## Qu’est-ce qu’un pool de valeur ?

Zcash conserve les fonds dans des systèmes comptables distincts appelés **pools de valeur**. Chaque pool possède ses propres règles cryptographiques et ses propres propriétés de confidentialité. Le protocole suit la quantité de valeur présente dans chaque pool et vérifie chaque transfert entre eux, afin qu’un bogue dans un pool ne puisse pas créer de pièces dans un autre.

| Pool | Confidentialité | Remarques |
| --- | --- | --- |
| Transparent | Aucune | Public, comme Bitcoin. Les adresses commencent par `t`. |
| Sprout | Protégé | Le pool d’origine, lancé le 28 octobre 2016. |
| Sapling | Protégé | Introduit le 28 octobre 2018. Les adresses commencent par `zs`. |
| Orchard | Protégé | Activé le 31 mai 2022 avec NU5. Réservé aux dépenses depuis Ironwood. |
| Ironwood | Protégé | Activé le 28 juillet 2026 avec NU6.3. Les nouvelles valeurs protégées y sont versées. |

Vous choisissez rarement vous-même un pool. Une **adresse unifiée** (`u1...`) regroupe plusieurs récepteurs, et votre portefeuille choisit le pool adapté à chaque paiement.

![img1](/content-images/4ba8cca2-cea5-42d2-8ec2-2122b26f5144-9db37e245e.webp)
Fig. 1 : Les trois pools protégés (Sprout, Sapling et Orchard) jusqu’au 29 octobre 2025, avant l’activation de Ironwood

## Les pools

<h3 id="ironwood" class="text-3xl font-bold my-4">Ironwood</h3>

Ironwood a été activé le 28 juillet 2026 au bloc 3 428 143 dans le cadre de la mise à niveau du réseau NU6.3.

Il existe parce qu’une vulnérabilité a été découverte en mai 2026 dans le système de preuve de Orchard. Rien n’indique qu’elle ait été exploitée, mais cette faille signifiait que les preuves seules ne pouvaient pas démontrer la validité de l’offre protégée. Plutôt que de corriger le système en place, le réseau a créé un nouveau pool doté d’un circuit corrigé et y a transféré la valeur par un sas comptable qui comptabilise publiquement chaque pièce. Cette comptabilité rétablit la garantie que l’offre protégée est entièrement couverte.

Ironwood réutilise le modèle Action de Orchard et les preuves Halo 2 ; son fonctionnement au quotidien est donc le même. Deux nouveautés sont à signaler :

- Les transactions utilisent le format v6.
- Les notes de Ironwood sont **récupérables en cas de percée quantique** grâce à [ZIP 2005](https://zips.z.cash/zip-2005) : l’enregistrement on-chain d’une pièce reste récupérable si un futur ordinateur quantique casse la cryptographie actuelle. Il s’agit d’une voie de récupération, et non d’une résistance au quantique ; elle ne s’applique pas aux anciens pools.

Vous n’avez pas besoin d’une nouvelle adresse. Consultez [Ironwood](/zcash-tech/ironwood) pour en savoir plus sur la mise à niveau.

<h3 id="orchard" class="text-3xl font-bold my-4">Orchard</h3>

![img2](/content-images/a672e001-6dbc-4e76-ab31-0ed7d7d2ff72-93b5a23e5d.webp)
Fig. 2 : Le pool Orchard jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Orchard a été activé le 31 mai 2022 avec la mise à niveau du réseau NU5. Il a introduit un protocole protégé [](/zcash-tech/orchard) sans configuration de confiance, fondé sur les **Actions** plutôt que sur des entrées et sorties protégées distinctes. Il est devenu le principal pool utilisé par les adresses unifiées.

Depuis l’activation de Ironwood, **Orchard est réservé aux dépenses**. Aucune nouvelle valeur ne peut y entrer. Les fonds qui s’y trouvent peuvent toujours être dépensés et sont transférés vers Ironwood par le sas comptable. Les portefeuilles gèrent ce transfert, et la plupart vous permettent d’en contrôler le rythme. Le montant de chaque transfert sortant de Orchard apparaît sur la blockchain ; la façon dont un portefeuille le répartit et le planifie compte donc pour la confidentialité.

Si vous détenez des fonds dans Orchard, consultez [Ironwood](/zcash-tech/ironwood) pour comprendre les conséquences concrètes de cette migration.

<h3 id="sapling" class="text-3xl font-bold my-4">Sapling</h3>

![img3](/content-images/b1c6bb71-9356-45eb-8e4a-19d7cf1790ae-5e3051b082.webp)
Fig. 3 : Le pool Sapling jusqu’au 29 octobre 2025, avant l’activation de Ironwood

[Sapling](https://z.cash/upgrade/sapling) a été introduit le 28 octobre 2018. Il a rendu les transactions protégées assez rapides pour un usage courant, alors que les transactions Sprout étaient longues et difficiles à créer.

Les nouveautés apportées par Sapling :

- Création beaucoup plus rapide des transactions protégées.
- Des clés pour lecture seule, pour vous permettre de montrer les activités entrantes et sortantes sans révéler votre clé de dépense.
- Des clés distinctes permettant aux portefeuilles matériels de signer des transactions protégées.

Les adresses Sapling commencent par `zs`. Sapling n’est pas concerné par le fait que Orchard soit réservé aux dépenses : il accepte toujours les fonds et les portefeuilles protégés le prennent en charge.

<h3 id="sprout" class="text-3xl font-bold my-4">Sprout</h3>

![img4](/content-images/956eceed-f4d6-4087-99d0-32a770449dda-a3cc45305e.webp)
Fig. 4 : Le pool Sprout jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Sprout était le premier protocole de confidentialité à divulgation nulle de connaissance ouvert et sans permission. Lancé le 28 octobre 2016, il utilise des adresses qui commencent par `zc`. Son nom soulignait que le logiciel était récent et encore en développement.

Sprout était aussi le pool utilisé pendant la [période de minage à démarrage lent](https://electriccoin.co/blog/slow-start-and-mining-ecosystem/), qui a façonné la distribution initiale de ZEC.

À mesure que l’usage des pools protégés s’est développé, Sprout s’est révélé lent, avec des limites en matière de confidentialité et de mise à l’échelle, ce qui a conduit à la mise à niveau Sapling. Si vous détenez encore des fonds dans Sprout, transférez-les vers un pool plus récent à l’aide d’un portefeuille qui le prend en charge.

<h3 id="transparent" class="text-3xl font-bold my-4">Transparent</h3>

![img5](/content-images/01de2907-b62d-4421-83d7-ea4908faa828-6f74b724ed.webp)
Fig. 5 : Le pool Transparent jusqu’au 29 octobre 2025, avant l’activation de Ironwood

Le pool transparent n’est pas confidentiel. Ses adresses commencent par `t`, et ses transactions fonctionnent comme celles de Bitcoin : prise en charge des signatures multiples, adresses publiques et visibilité sur la blockchain de chaque expéditeur, destinataire et montant.

De nombreux exchanges centralisés utilisent des adresses transparentes pour les dépôts et retraits ZEC ; tout paiement qui passe par l’une de ces adresses est donc public de ce côté. La création de transactions protégées demande plus de calcul que celle de transactions transparentes, ce qui explique pourquoi certains services choisissent encore les adresses transparentes.

## Transférer de la valeur entre les pools

| Transfert | Nom | Confidentialité |
| --- | --- | --- |
| De protégé à protégé | z à z | Le plus confidentiel. L’expéditeur, le destinataire et le montant restent cachés. |
| De protégé à transparent | Déprotection | Le montant et l’adresse transparente du destinataire sont visibles on-chain. |
| De transparent à protégé | Protection | Le côté transparent est visible, tout comme le montant transféré. |
| De transparent à transparent | t à t | Entièrement public. |

Pour une confidentialité renforcée, conservez vos fonds dans un pool protégé et envoyez-les d’un pool protégé à un autre dès que possible.

## De Orchard à Ironwood

Orchard n’accepte plus de nouveaux dépôts, et les valeurs qui s’y trouvaient déjà sont transférées vers Ironwood par le sas comptable. Vous pouvez suivre les totaux sur [ironwood.live](https://ironwood.live/).

Voici ce que cela signifie pour vous :

1. **Les nouvelles activités protégées** sont automatiquement dirigées vers Ironwood. Vous n’avez rien à faire.
2. **Les fonds déjà présents dans Orchard** doivent migrer. Les portefeuilles qui prennent en charge Ironwood s’en chargent pour vous, généralement par étapes.
3. **Sapling n’est pas concerné.** Seul Orchard a été fermé aux dépôts.
4. **Le sas comptable comptabilise chaque transfert**, ce qui montre qu’aucune pièce n’a été créée en cours de route.

> **Une réserve concernant la confidentialité.** Le sas comptable publie le *montant* transféré entre les pools, ainsi que la hauteur du bloc. L’expéditeur et le destinataire restent cachés, mais un montant distinctif peut être associé à vous. C’est pourquoi les portefeuilles migrent les fonds par étapes, en utilisant des montants standard plutôt qu’en transférant un solde en une seule fois. Laissez votre portefeuille gérer le rythme et envisagez Tor ou un VPN afin que votre adresse IP ne soit pas associée aux montants transférés.

Consultez [Le sas comptable](/zcash-tech/the-turnstile) pour comprendre le fonctionnement de la comptabilité.

## Erreurs courantes

- **Envoyer d’une adresse t à une autre adresse t.** Tout est public. Protégez d’abord vos fonds.
- **Penser que Orchard accepte encore des fonds.** Il est réservé aux dépenses depuis le 28 juillet 2026. La valeur peut en sortir, mais rien de nouveau n’y entre.
- **Confondre Sapling et les adresses unifiées.** Les adresses Sapling commencent par `zs`. Les adresses unifiées commencent par `u1` et regroupent plusieurs récepteurs ; le pool qui reçoit votre paiement dépend donc des récepteurs inclus dans l’adresse.
- **Laisser des fonds dans Sprout.** Transférez-les vers un pool plus récent.
- **S’attendre à ce qu’une migration soit invisible.** Le montant qui traverse le sas comptable est public, même si l’expéditeur et le destinataire ne le sont pas.
- **Penser que la protection est entièrement confidentielle.** L’opération de protection est visible on-chain. Ce qui se passe ensuite dans le pool protégé ne l’est pas.

## Pages connexes

- [Ironwood](/zcash-tech/ironwood) : la mise à niveau qui a créé le pool le plus récent
- [Le sas comptable](/zcash-tech/the-turnstile) : comment les transferts de valeur entre les pools sont audités
- [Portefeuilles](/using-zcash/wallets) : les portefeuilles compatibles avec chaque pool
- [Transactions](/using-zcash/transactions) : comment envoyer des transactions protégées
- [Acheter ZEC](/using-zcash/buying-zec) : acquérir ZEC avant de l’utiliser dans les pools
- [zk-SNARKs](/zcash-tech/zk-snarks) : la cryptographie derrière les pools protégés
- [Zcash Bases](/start-here/what-is-zec-and-zcash) : notions de base sur la confidentialité de Zcash
