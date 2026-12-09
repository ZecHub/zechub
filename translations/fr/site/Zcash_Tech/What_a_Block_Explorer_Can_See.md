<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/What_a_Block_Explorer_Can_See.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ce qu’un explorateur de blocs peut voir sur Zcash

> Un explorateur de blocs affiche la partie publique de la chaîne. Sur Zcash, il s’agit de l’activité transparente et des limites des pools protégés, et non de ce qui se passe à l’intérieur.

## En bref

- Sur Bitcoin, un explorateur de blocs affiche tout : l’expéditeur, le destinataire et le montant.
- Sur Zcash, cela ne vaut que pour l’activité transparente.
- Un explorateur peut voir la valeur entrer dans un pool protégé et en sortir, mais pas ce qui s’y passe.
- Les transactions entièrement protégées ne révèlent ni expéditeur, ni destinataire, ni montant.
- Tout chiffre public sur la « part protégée » est un minimum, car l’activité entièrement privée est invisible de l’extérieur.

## Types d’adresses

Zcash possède des adresses transparentes et protégées, et la plupart des portefeuilles fournissent désormais une seule adresse qui prend en charge les deux.

- **Les adresses transparentes** commencent par `t` et fonctionnent comme les adresses Bitcoin. Les soldes et les paiements sont publics.
- **Les adresses unifiées** commencent par `u1` ([ZIP 316](https://zips.z.cash/zip-0316)). Une adresse unifiée peut contenir plusieurs récepteurs, y compris des récepteurs protégés, et un portefeuille choisit le meilleur. Une révision préliminaire de ZIP 316 modifierait les préfixes ; vérifiez donc ZIP si vous vous y fiez.
- **Les anciennes adresses protégées** commencent par `zs` (Sapling) ou `zc` (Sprout). Le réseau peut confirmer la validité d’un paiement protégé sans révéler l’expéditeur, le destinataire ni le montant.

## Ce qu’un explorateur voit selon le type de transaction

| transaction | Expéditeur | Destinataire | Montant |
|---|---|---|---|
| De transparent à transparent | Visible | Visible | Visible |
| De transparent à protégé (protection) | Visible | Masqué | Visible |
| De protégé à transparent (déprotection) | Masqué | Visible | Visible |
| De protégé à protégé | Masqué | Masqué | Masqué |
| Entre deux pools protégés | Masqué | Masqué | Visible |

Dans toutes les lignes, les autres détails restent publics : la date à laquelle la transaction a été minée, sa taille, ses frais et le nombre d’entrées, de sorties ou d’actions protégées qu’elle comporte.

Le total de ZEC détenu dans chaque pool protégé est également public, afin que le réseau puisse prouver qu’aucune pièce n’a été créée à partir de rien.

## Plusieurs pools, une seule limite

Zcash possède quatre pools protégés : Sprout, Sapling, Orchard et Ironwood. Ironwood a été activé le 28 juillet 2026, et Orchard ne permet plus que les dépenses depuis cette date, de sorte que les nouveaux fonds protégés vont dans Ironwood. Orchard ne reçoit plus de paiements, et les fonds existants y restent jusqu’à ce que vous les déplaciez, sans date limite. Consultez [Ironwood](/zcash-tech/ironwood).

Le transfert de valeur d’un pool à un autre franchit un sas comptable, et le montant transféré est public. L’expéditeur, le destinataire et les adresses restent masqués. C’est pourquoi un explorateur peut afficher des fonds quittant Orchard pour Ironwood lors d’une migration. Consultez [Le sas comptable](/zcash-tech/the-turnstile).

## Ce qu’un explorateur ne peut pas voir

- L’expéditeur, le destinataire et le montant d’une transaction entièrement protégée.
- Le solde d’une adresse protégée individuelle.
- Ce qui arrive aux fonds une fois qu’ils se trouvent dans un pool.

Si vous interrogez les données brutes, les champs relatifs à l’expéditeur et au destinataire protégés sont vides. L’explorateur ne les masque pas par choix : ils n’ont jamais figuré sur la chaîne sous une forme lisible. Les données sont chiffrées, et seule une personne disposant de la bonne [clé pour lecture seule](/zcash-tech/viewing-keys) peut les lire.

Une exception mérite d’être signalée. Les mineurs peuvent recevoir leur récompense de bloc à une adresse protégée, mais ces sorties coinbase sont publiques ([ZIP 213](https://zips.z.cash/zip-0213)) : elles utilisent une clé fixe qui révèle l’adresse et le montant. Une adresse protégée ne rend pas privée une récompense de minage.

## Pourquoi c’est important

**Votre confidentialité repose sur la cryptographie, et non sur la confiance accordée à une entreprise.** Un fournisseur de données ne peut pas examiner une transaction protégée, même s’il le souhaite.

**Les chiffres publics sur la part protégée sous-estiment la confidentialité.** Les chercheurs ne peuvent mesurer que ce qui franchit la limite publique ; ils ne peuvent donc pas comptabiliser de l’extérieur l’activité entièrement protégée.

**Un pool protégé plus important protège tout le monde.** Plus il y a de personnes qui utilisent des adresses protégées, plus le paiement privé d’une personne se fond dans la masse.

## Passez à la pratique

- Utilisez un portefeuille qui privilégie par défaut les adresses protégées, comme [ZODL](https://zodl.com) ou [Zingo!](https://www.zingolabs.org/). Consultez [Portefeuilles](/using-zcash/wallets) pour connaître les solutions actuellement prises en charge.
- Lorsque vous recevez ZEC à une adresse transparente, transférez-le vers une adresse protégée avant de le dépenser.
- Payez à des adresses protégées lorsque vous le pouvez. Tout paiement transparent est entièrement public, contrairement à un paiement protégé.
- N’oubliez pas que la protection et la déprotection révèlent le montant.

## Questions fréquentes

<FaqItem q="Can a block explorer see my balance?">

Uniquement pour les adresses transparentes. Pour les fonds protégés, un explorateur voit les totaux des pools, et non le solde d’une adresse donnée.

</FaqItem>

<FaqItem q="If I shield ZEC, can anyone tell I did?">

Oui. Le côté transparent d’une transaction de protection et son montant sont publics. Ce qui se passe ensuite à l’intérieur du pool ne l’est pas.

</FaqItem>

<FaqItem q="Can someone read my shielded transactions with my address?">

Non. Une adresse permet seulement aux autres de vous envoyer des fonds. Pour consulter votre historique, il faut une clé pour lecture seule, dont vous choisissez de partager ou non l’accès.

</FaqItem>

<FaqItem q="Why do shielded stats look small?">

Les explorateurs ne peuvent comptabiliser que ce qui franchit la limite publique ; ils sous-estiment donc l’activité entièrement protégée.

</FaqItem>

## Ressources

- [Zcash : recommandations en matière de confidentialité et de sécurité](https://z.cash/support/security/privacy-security-recommendations/)
- [Un écosystème protégé (Electric Coin Company)](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)
- [Comment fonctionne la technologie de Zcash](https://z.cash/technology/)
- [ZecBlock](https://zecblock.com/)

## Pages associées

- [Les bases de Zcash](/start-here/what-is-zec-and-zcash)
- [Pools protégés](/using-zcash/shielded-pools)
- [Clés pour lecture seule](/zcash-tech/viewing-keys)
- [Le sas comptable](/zcash-tech/the-turnstile)
- [zk-SNARKs](/zcash-tech/zk-snarks)
