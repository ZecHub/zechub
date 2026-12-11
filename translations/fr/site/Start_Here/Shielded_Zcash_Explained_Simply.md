<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Shielded_Zcash_Explained_Simply.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash protégées, expliquées simplement

## En bref

- Sur une blockchain transparente, tout le monde peut rechercher une adresse, consulter son solde et suivre ses fonds. Les Zcash protégées masquent **l’expéditeur, le destinataire et le montant**, tandis que le réseau peut toujours vérifier la validité de chaque paiement.
- Votre adresse indique de quel côté vous vous trouvez : `t` est public, `u1` et `zs` sont protégées.
- Les ZEC protégées se trouvent dans des **pools**. Aujourd’hui, le principal est **Ironwood**. Orchard ne permet que les dépenses, et ses fonds sont transférés vers Ironwood.
- Vous n’avez pas à choisir de pool. Partagez une adresse unifiée (`u1...`), et votre portefeuille s’occupe du reste.
- Les ZEC provenant d’un exchange arrivent souvent de manière transparente. **Protégez-les avant de les dépenser.**
- Les frais sont faibles, fixés pour chaque action et visibles par tout le monde, même dans un paiement entièrement protégé.

---

## À qui s’adresse cette page

- Aux nouveaux détenteurs de ZEC qui veulent savoir si leurs fonds sont privés
- À toute personne ayant retiré des ZEC d’un exchange et qui ne sait pas ce qu’il est advenu de sa confidentialité
- Aux rédacteurs et aux modérateurs qui ont besoin d’une page à partager avant de diriger les lecteurs vers des pages plus détaillées

<br/>

## Ce que signifie « protégé »

Chaque transaction sur une blockchain transparente laisse une trace publique. Tout le monde peut rechercher une adresse, voir le montant qu’elle contient et suivre l’origine de ses fonds ainsi que leur destination. Cette trace reste publique longtemps après la fin du paiement.

Zcash vous donne le choix. Les ZEC transparents fonctionnent comme le Bitcoin, et toute personne disposant d’un explorateur de blocs peut les suivre. Les ZEC protégés masquent l’expéditeur, le destinataire et le montant aux yeux du public.

Le réseau doit tout de même vérifier deux choses : l’expéditeur dispose bien des fonds et ceux-ci ne sont pas dépensés deux fois. Zcash vérifie cela à l’aide de [preuves à divulgation nulle de connaissance](/zcash-tech/zk-snarks). Chaque paiement protégé s’accompagne d’une preuve qu’il respecte les règles, et le réseau vérifie cette preuve sans voir le contenu du paiement. Cette confidentialité ne repose ni sur un mélangeur ni sur un service tiers. Elle est intégrée au protocole.

<br/>

## Votre adresse indique de quel côté vous vous trouvez

| L’adresse commence par | Description | Privée ? |
|---|---|---|
| `u1` | Adresse unifiée. Une adresse qui peut contenir plusieurs récepteurs, y compris des récepteurs protégés | Oui, si le paiement provient d’un solde protégé |
| `zs` | Adresse protégée Sapling | Oui |
| `t` | Adresse transparente | Non. Fonctionne comme le Bitcoin |
| `tex1` | Adresse transparente exchange (TEX), utilisée par certains exchanges pour les dépôts | Non. Les paiements qui y sont envoyés sont publics |

Partagez votre adresse unifiée dès que possible. Un portefeuille qui lui envoie un paiement choisit le meilleur récepteur qu’il prend en charge ; vous n’avez donc jamais à vous soucier des pools.

Pour en savoir plus, consultez [Adresses unifiées](/using-zcash/unified-addresses), [Adresses TEX](/using-zcash/transparent-exchange-addresses) et [Qui peut voir vos Zcash payment ?](/start-here/who-can-see-your-zcash-payment).

<br/>

## Où se trouvent les ZEC protégées : les pools

Zcash conserve les fonds dans des **pools de valeur** distincts. Chaque pool utilise sa propre cryptographie, et le réseau suit le montant total des fonds qu’il contient.

| Pool | Statut | Ce que cela signifie pour vous |
|---|---|---|
| **Ironwood** | Principal pool protégé actuellement, actif depuis le 28 juillet 2026 (NU6.3) | C’est là que vont les nouvelles ZEC protégées. Les portefeuilles actuels l’utilisent automatiquement |
| **Orchard** | Réservé aux dépenses depuis Ironwood | Les fonds peuvent en sortir, mais aucun nouveau fonds ne peut y entrer. Transférez-les vers Ironwood à l’aide de la fonction de migration de votre portefeuille |
| **Sapling** | Toujours actif | Les adresses `zs` fonctionnent encore et de nombreux portefeuilles les prennent toujours en charge |
| **Sprout** | Retiré du service | Le pool d’origine, créé en 2016. Depuis NU7, les fonds Sprout ne peuvent plus être déplacés sur Mainnet |
| **Transparent** | Actif | Public, comme le Bitcoin |

Pourquoi un nouveau pool ? En mai 2026, un chercheur a découvert une faille dans le système de preuve de Orchard. Rien n’indique qu’elle ait jamais été exploitée, mais le réseau a tout de même créé Ironwood à partir d’un circuit corrigé. Chaque pièce qui entre dans Ironwood passe par un point de contrôle public appelé le sas comptable, ce qui permet à tout le monde de vérifier qu’aucune ZEC n’a été créée frauduleusement.

Pour avoir une vue d’ensemble, consultez [Zcash Pools de valeur](/using-zcash/shielded-pools) et [Ironwood](/zcash-tech/ironwood).

<br/>

## Comment protéger vos ZEC

**Si votre exchange permet les retraits protégés :** retirez directement vers l’adresse `u1` de votre portefeuille. Vos ZEC arrivent alors protégées.

**Si votre exchange n’envoie des fonds qu’à des adresses transparentes :** retirez-les vers l’adresse transparente de votre portefeuille, puis protégez les fonds. Des portefeuilles comme [ZODL](https://zodl.com) et [Zingo!](https://www.zingolabs.org/) peuvent protéger les fonds transparents reçus, certains le faisant automatiquement. Faites-le avant toute dépense.

**S’il vous reste des fonds dans Orchard :** utilisez la fonction de migration intégrée à votre portefeuille pour les transférer vers Ironwood.

Pour savoir quels exchanges prennent en charge quels types d’adresses, consultez [Exchanges dépositaires](/using-zcash/custodial-exchanges). Pour des vidéos qui vous guident étape par étape, consultez [Utiliser ZEC en toute confidentialité](/guides/using-zec-privately). Si vous restaurez un ancien portefeuille, consultez [Récupérer des fonds](/using-zcash/recovering-funds).

<br/>

## Les frais, simplement

Les frais de Zcash ne dépendent pas du montant envoyé. Ils dépendent du nombre d’éléments, appelés **actions logiques**, que comporte une transaction. Cette règle provient de [ZIP 317](https://zips.z.cash/zip-0317).

Depuis le bloc 3 590 000 (19 novembre 2026), les frais s’élèvent à **1 000 zatoshis par action**, conformément à [ZIP 2009](https://zips.z.cash/zip-2009). Un paiement simple coûte 2 000 zatoshis, soit 0,00002 ZEC. Une transaction comportant davantage d’éléments coûte plus cher. Par exemple, un portefeuille qui regroupe de nombreux petits paiements reçus paie des frais pour chacun d’eux.

Laissez votre portefeuille fixer les frais et tenez-le à jour. Des frais fixés manuellement peuvent révéler le logiciel de portefeuille que vous utilisez. Pour en savoir plus, consultez [Zcash Frais](/using-zcash/transactions#zcash-fees).

<br/>

## Erreurs courantes qui compromettent la confidentialité

- **Dépenser directement depuis un solde transparent.** Les retraits d’un exchange arrivent souvent sur une adresse `t`. Toute dépense effectuée à partir de cette adresse est publique. Protégez les fonds d’abord.
- **S’attendre à ce que tous les paiements vers votre adresse unifiée soient privés.** Si l’expéditeur ne peut envoyer que des ZEC transparentes, elles arrivent sur votre récepteur transparent, et le paiement est public. Protégez les fonds ensuite.
- **Protéger puis déprotéger le même montant.** Lorsqu’une ZEC entre dans un pool protégé ou en sort, le montant est visible. Si 3,17 ZEC y entrent et que 3,17 ZEC en sortent une heure plus tard, un observateur peut établir un lien entre les deux.
- **Déplacer les fonds Orchard en une seule fois, de manière évidente.** Le montant de chaque transfert sortant de Orchard est visible. Laissez votre portefeuille fractionner le transfert et l’étaler dans le temps.
- **Donner la même adresse à tout le monde.** Deux personnes qui vous ont payé peuvent comparer leurs informations. Donnez à chaque expéditeur une nouvelle adresse unifiée générée par votre portefeuille.
- **Partager une clé pour lecture seule sans précaution.** Une clé pour lecture seule ne peut pas être révoquée. Quiconque la possède peut lire le contenu de cette adresse aussi longtemps qu’elle existe.
- **Publier des captures d’écran.** Les soldes, adresses complètes, mémos et codes QR figurant dans une capture d’écran annulent la protection assurée par les pools.
- **Oublier qu’une information publique le reste pour toujours.** Vous ne pouvez pas rendre un paiement privé après l’avoir envoyé.

<br/>

## Mettez cela en pratique

1. Choisissez dans la [liste des portefeuilles](/using-zcash/wallets) un portefeuille qui prend en charge Ironwood et protège les fonds par défaut.
2. Recevez des ZEC à une adresse unifiée (`u1`).
3. Si des ZEC arrivent sur une adresse transparente, protégez-les avant de les dépenser.
4. Envoyez des paiements aux adresses protégées ou unifiées des autres personnes dès qu’elles en ont une.
5. Transférez tout solde Orchard vers Ironwood à l’aide de la fonction de migration de votre portefeuille.

<br/>

## Pages associées

- [Qui peut voir vos Zcash payment ?](/start-here/who-can-see-your-zcash-payment)
- [Zcash Pools de valeur](/using-zcash/shielded-pools)
- [Ironwood](/zcash-tech/ironwood)
- [Adresses unifiées](/using-zcash/unified-addresses)
- [Transactions et frais](/using-zcash/transactions)
- [Utiliser ZEC en toute confidentialité](/guides/using-zec-privately)
- [La fongibilité, expliquée simplement](/start-here/fungibility-explained-simply)
- [Portefeuilles](/using-zcash/wallets)
