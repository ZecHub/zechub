# Zero to Zero Knowledge : transactions transparentes ou protégées et adresses unifiées

**Série :** [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge)

Zcash propose deux types de transactions, transparentes et protégées, ainsi qu’un moyen de combiner leurs adresses : l’adresse unifiée. Cette page explique la différence, la façon dont une adresse unifiée est construite et les éléments à prendre en compte dans un portefeuille.

## Transactions transparentes et protégées

| | Transparentes | Protégées |
|---|---|---|
| Adresses | Adresses t (Base58Check) | Adresses pour un pool protégé (Sapling, Orchard et les pools ultérieurs) |
| Informations publiques | Expéditeur, destinataire et montant, comme avec Bitcoin | Rien, hormis la preuve que la transaction est valide |
| Fonctionnement de la confidentialité | Aucun | Preuves à divulgation nulle de connaissance |

L’expression « transaction protégée » désigne toute transaction dont les adresses appartiennent à un pool protégé. Le transfert de valeur entre des pools peut révéler le montant à un observateur extérieur, d’où le suivi des soldes des pools (voir [Le sas comptable](/zcash-tech/the-turnstile)).

## Types d’adresses

| Type | Encodage | Remarques |
|---|---|---|
| Transparente | Base58Check | Publique, comme avec Bitcoin |
| Sapling | Bech32 | Protégée |
| Adresse unifiée (UA) | Bech32m | Regroupe plusieurs destinataires dans une seule adresse |

Chaque type est plus long que le précédent, ce qui allonge également les codes QR.

## Fonctionnement d’une adresse unifiée

Une UA est une adresse unique qui contient un destinataire pour chaque pool pris en charge par son propriétaire. Le portefeuille de l’expéditeur choisit le meilleur destinataire utilisable, de sorte que l’expéditeur n’a pas à choisir de pool.

En coulisses (ZIP 316) :

- Chaque destinataire est encodé sous la forme d’un **code de type**, d’une **longueur** et des **données de l’adresse**.
- Les codes de type sont : `0x00` transparent (P2PKH), `0x01` transparent (P2SH), `0x02` Sapling, `0x03` Orchard.
- Les destinataires sont assemblés, puis encodés avec Bech32m.
- Une UA doit contenir au moins un destinataire protégé, afin que la confidentialité soit toujours possible. Les adresses Sprout ne peuvent pas faire partie d’une UA.

Spécification complète : [ZIP 316 : adresses unifiées](https://zips.z.cash/zip-0316). Consultez également [Adresses unifiées](/zcash-tech/unified-addresses).

## Pourquoi les adresses unifiées sont importantes

- **Plus simples pour les exchanges et les commerçants.** Une seule adresse peut accepter en toute sécurité des dépôts protégés, sans flux distinct pour chaque pool.
- **Évolutives.** De nouveaux pools peuvent être ajoutés comme nouveaux destinataires sans perturber les portefeuilles existants ni invalider les adresses déjà utilisées.
- **Protégées par défaut.** Comme chaque UA contient un destinataire protégé, son utilisation déplace la valeur vers les pools protégés.

## Orchard et les Actions

Le pool Orchard a introduit les **Actions**. Une Action regroupe en un seul engagement de valeur ce que Sapling traitait comme une Dépense et une Sortie distinctes. Cela présente deux avantages :

- Toutes les Actions d’une transaction partagent une **ancre unique**, ce qui réduit les fuites de métadonnées.
- La structure fusionnée permet d’optimiser le système de preuve Halo 2.

Daira-Emma Hopwood explique les positions des ancres dans [Explication de la sécurité de Zcash](https://www.youtube.com/watch?v=f6UToqiIdeY) (Zcon3).

Depuis la mise à niveau NU6.3, le pool Orchard n’accepte plus de nouveaux apports et les portefeuilles peuvent transférer des fonds vers le pool Ironwood. Pour connaître l’état de chaque pool, consultez [Pools protégés](/using-zcash/shielded-pools).

## Solde de valeur et confidentialité

Dans certains cas, comme lors d’une transaction entre pools, le montant peut être visible par un observateur extérieur. Chaque pool possède un solde de valeur, constitué à partir d’engagements homomorphes, qui prouve la valeur totale du pool et empêche la contrefaçon. Consultez [ZIP 209 : interdire les soldes de valeur de chaîne hors limites dans les pools](https://zips.z.cash/zip-0209).

## Choisir un portefeuille

Privilégiez un portefeuille maintenu qui vous indique ce qu’une transaction révélera avant son envoi. Le comparatif des portefeuilles sur la page [Portefeuilles](/wallets) précise quels portefeuilles sont maintenus et lesquels prennent en charge les pools les plus récents. Les portefeuilles qui ne sont plus maintenus ne peuvent pas suivre les mises à niveau du réseau et ne doivent pas être utilisés pour de nouveaux fonds.

## Pour aller plus loin

- [Adresses unifiées](/zcash-tech/unified-addresses)
- [Pools protégés](/using-zcash/shielded-pools)
- [Zero to Zero Knowledge](/zero-to-zero-knowledge/zero-to-zero-knowledge) : la série complète
