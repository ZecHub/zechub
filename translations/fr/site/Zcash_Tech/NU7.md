<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# NU7

NU7 a été activée sur Zcash Mainnet au bloc 3,543,405 le 6 novembre 2026 (02:34 UTC ; dans la soirée du 5 novembre dans les fuseaux horaires des États-Unis), et est en vigueur depuis.

> **Historique.** Cette page décrit NU7 telle qu’elle était lors de son activation le 6 novembre 2026. Les mises à niveau du réseau ultérieures peuvent avoir modifié ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

NU7 est une mise à niveau du réseau Zcash [network upgrade](../start-here/network-upgrades), déployée par [ZIP 259](https://zips.z.cash/zip-0259). Elle a réduit l’intervalle entre les blocs de 75 à 25 secondes, plafonné le nombre d’actions protégées pouvant être incluses dans un bloc, commencé à retirer de la circulation 60 % des frais de transaction afin de pouvoir les réémettre aux futurs mineurs et rendu les transactions de version 4 invalides, ce qui a mis fin à l’ancien pool Sprout. Elle n’a pas introduit de nouveau format de transaction. Son identifiant de branche de consensus est `0x77190ad9`.

## En bref

| | |
|---|---|
| **Activation** | Bloc 3,543,405 de Mainnet, le 6 novembre 2026 à 02:34 UTC. Testnet : bloc 4,465,026, le 4 octobre 2026 |
| **Déployée par** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Identifiant de branche de consensus** | 77190ad9 |
| **Principaux changements** | Blocs de 25 secondes ([ZIP 218](https://zips.z.cash/zip-0218)), limites des actions protégées, mécanisme de durabilité du réseau ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transactions de version 4 interdites ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subvention de bloc** | 0.52083333 ZEC par bloc, contre 1.5625 auparavant. Environ 1,800 ZEC sont toujours émis par jour |
| **Frais** | 60 % des frais de chaque bloc sont retirés de la circulation et réémis aux mineurs à partir du bloc 8,939,664 (prévu vers février 2031) |
| **Sprout** | Impossible à dépenser, car seules les transactions de version 4 peuvent le dépenser |
| **Logiciel** | Zebra 7.0.0 ou version ultérieure. Il n’existe pas de version zcashd prenant en charge NU7 |

## Pourquoi c’est important

Avant NU7, il fallait attendre en moyenne 75 secondes pour obtenir une première confirmation, ce qui est lent à la caisse d’un magasin, pour un dépôt sur un exchange ou pour un échange inter-chaînes. NU7 a ramené ce délai à environ 25 secondes sans créer davantage de ZEC : la récompense par bloc a été réduite au tiers, de sorte que l’émission quotidienne est restée la même. C’est également la première mise à niveau à ajouter un mécanisme visant à financer la sécurité du réseau après la réduction des récompenses de bloc.

Vous découvrez Zcash ? Commencez par [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash) et [Pools protégés](../using-zcash/shielded-pools), puis revenez ici.

## Analogie visuelle

Imaginez la chaîne comme une ligne de train. Avant NU7, un train partait toutes les 75 secondes et pouvait transporter autant de passagers qu’il en tenait dans 2 MB. NU7 fait partir un train toutes les 25 secondes, verse à chaque conducteur un tiers de l’ancienne rémunération, de sorte que le total quotidien reste identique, et limite le nombre de passagers les plus lourds (les actions protégées) pouvant monter dans un train, afin qu’aucun train ne mette trop longtemps à être vérifié.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ce que NU7 a changé

### Intervalle cible de 25 secondes entre les blocs (ZIP 218)

- L’ajustement de la difficulté vise désormais un bloc toutes les **25 secondes** au lieu de 75, si bien que les blocs arrivent trois fois plus souvent.
- La subvention de bloc a été divisée par trois : **0.52083333 ZEC** par bloc pendant la période de halving actuelle (elle était de 1.5625 ZEC). L’émission quotidienne reste d’environ 1,800 ZEC (3,456 blocs par jour au lieu de 1,152).
- Les halvings ont toujours lieu tous les quatre ans. Comme les blocs sont plus rapides, le prochain halving a été avancé au bloc **6,132,390**, prévu vers la fin novembre 2028 avec un intervalle de 25 secondes (ZIP 259).
- La fenêtre de calcul de la difficulté est passée de 17 à **102 blocs**, afin que l’ajustement porte toujours sur une période similaire.
- L’expiration par défaut des transactions est passée de 40 à **120 blocs**, ce qui la maintient à environ 50 minutes.

### Limites des actions protégées (ZIP 218)

Chaque bloc dispose désormais d’un budget partagé et de limites par pool :

| Limite | Par bloc |
|---|---|
| Toutes les actions protégées, tous pools confondus | 330 |
| Actions Orchard | 330 |
| Actions Ironwood | 330 |
| Entrées + sorties Sapling | 300 |
| Sprout JoinSplits | non autorisées |

Avant NU7, un bloc complet de 2 MB pouvait contenir environ 617 actions Orchard ou Ironwood, ou environ 2,107 sorties Sapling, sans limites par pool. ZIP 218 fixe les nouvelles limites de sorte que, même avec trois fois plus de blocs, le pire scénario pour les nœuds et la synchronisation des portefeuilles soit moins lourd qu’auparavant (par exemple, la bande passante maximale de synchronisation protégée des clients légers passe d’environ 271 à 169 MB par jour), tandis que le débit du protocole Orchard fait plus que doubler (d’environ 2.9 à 6.6 transactions par seconde pour les transactions à 2 actions).

### Mécanisme de durabilité du réseau (ZIP 235 + ZIP 237)

- **Retrait des frais (ZIP 235) :** 60 % des frais de transaction de chaque bloc sont retirés de la circulation ; les 40 % restants reviennent au mineur comme auparavant. Contrairement à une destruction, les ZEC retirés sont comptabilisés afin de pouvoir être réémis ultérieurement.
- **Réémission (ZIP 237) :** les ZEC retirés sont conservés dans un état public du consensus appelé solde de valeur NSM. Celui-ci a été initialisé à NU7 avec la valeur que les mineurs n’avaient pas réclamée par le passé. À partir du bloc **8,939,664** (prévu vers février 2031), une part fixe de ce solde est émise à chaque bloc, en plus de l’émission normale selon le calendrier des halvings.
- Le plafond d’offre n’augmente pas. Lorsque le solde est nul, l’émission suit exactement l’ancien calendrier des halvings.
- NU7 n’a **pas** déployé [ZIP 233](https://zips.z.cash/zip-0233) (retrait volontaire par les utilisateurs) ni [ZIP 234](https://zips.z.cash/zip-0234) (remplacement des halvings par une courbe régulière). Les sondages auprès des détenteurs de pièces ont choisi la conception qui préserve les halvings dans ZIP 237.
- Les chiffres (la réserve initiale de 368.58 ZEC, la fraction réémise par bloc et la raison pour laquelle cela commence au bloc 8,939,664) sont indiqués sur la page [Mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md).

### Transactions de version 4 interdites (ZIP 2003)

- À partir de NU7, toutes les transactions de version 4 sont invalides : non seulement les transferts Sprout, mais aussi les transactions transparentes uniquement et les transactions Sapling créées au format v4. Les transactions de version 5 (NU5) et de version 6 ([Ironwood](../zcash-tech/ironwood)) ne changent pas.
- Les transferts Sprout n’existent qu’au format v4. Il n’est donc plus possible de dépenser le pool [Sprout](../zcash-tech/sprout). Consultez [Récupérer des fonds](../using-zcash/recovering-funds).

### Modifications mineures

- Révisions des règles du fonds de développement afin que les flux de financement fonctionnent avec des blocs de 25 secondes ([ZIP 207](https://zips.z.cash/zip-0207) révision 2, [ZIP 214](https://zips.z.cash/zip-0214) révision 3), et mise à jour de la liste des adresses de flux de financement ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Les nœuds NU7 annoncent la version **170190** du protocole réseau sur Mainnet et déconnectent les pairs plus anciens après l’activation.

## Ce que NU7 n’a pas fait

- **Aucun nouveau format de transaction.** NU7 a délibérément évité une nouvelle migration des portefeuilles et des analyseurs juste après que Ironwood a introduit les transactions v6.
- **Aucun changement au plafond d’offre ni au rythme de halving de quatre ans.**
- **Aucun changement à la maturité de la coinbase.** Les pièces minées doivent toujours attendre 100 blocs avant de pouvoir être dépensées (désormais environ 42 minutes au lieu d’environ 2 heures).
- **Aucun nouveau pool protégé.** Ironwood (NU6.3) reste le pool le plus récent ; Orchard reste réservé aux dépenses, comme c’est le cas depuis Ironwood.

## Ce que chaque groupe devait faire

- **Opérateurs de nœuds :** exécutez [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ou une version ultérieure. Zebra 7 fait passer la base de données du format v28 au format v29 au premier démarrage, et Zebra 6.x ne peut pas lire le format v29 : sauvegardez donc `state/v28` avant la mise à niveau. `zcashd` ne propose aucune version NU7 (sa dernière version est la 6.20.0, datant de juin 2026) ; le guide de migration de l’API [zcashd du livre Zebra](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) associe chaque appel RPC `zcashd` à Zebra, [Zallet](../zcash-tech/zallet) ou à son remplacement. Consultez [Nœuds complets](../zcash-tech/full-nodes) et le [guide Zebra](../guides/hardened-zebrad) de renforcement de la sécurité.
- **Portefeuilles :** cessez de créer des transactions v4, utilisez l’expiration par défaut de 120 blocs, conservez une profondeur d’ancrage de 3 blocs (désormais environ 1.25 minute) et respectez les limites d’actions par bloc. Une transaction qui dépasse à elle seule une limite ne pourra jamais être minée.
- **Utilisateurs de portefeuilles matériels :** l’appareil de signature doit lui aussi prendre en charge NU7, et pas seulement l’application sur téléphone ou ordinateur. Keystone ne pouvait pas signer les transactions Zcash après l’activation, jusqu’à la version du micrologiciel [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026) ; consultez le guide [Keystone](../guides/keystone-zashi).
- **Exchanges et services de paiement :** une confirmation prend désormais 25 secondes, si bien que le même nombre de confirmations couvre un tiers du temps. Revérifiez le nombre de confirmations requises pour les dépôts en fonction du délai et du niveau de sécurité que vous souhaitez réellement, plutôt que de conserver l’ancien nombre par habitude.
- **Mineurs et pools :** les logiciels de minage et les modèles de blocs doivent utiliser la nouvelle subvention, le partage des frais et les limites d’actions ; les blocs créés selon les anciennes règles sont rejetés.

## Erreurs fréquentes

- **« Mon ancien nœud fonctionne toujours, donc tout va bien. »** Pour NU7 uniquement, ZIP 259 a levé la règle habituelle qui arrête le logiciel antérieur à la mise à niveau avant l’activation. Un Zebra 6.x ou un nœud `zcashd` peut rester en ligne avec les anciennes règles et se retrouver discrètement sur une chaîne qui n’est pas la chaîne réelle. Vérifiez que votre nœud indique une hauteur supérieure à 3,543,405 et correspond à celle d’un explorateur de blocs.
- **« Des blocs plus rapides signifient que davantage de ZEC sont créés. »** Non. La subvention par bloc a été réduite au tiers, l’émission quotidienne reste donc inchangée.
- **« 60 % des frais sont détruits pour toujours. »** Non. Ils sont retirés, puis réémis aux mineurs par le NSM ; le plafond d’offre ne change pas.
- **« Seuls les utilisateurs de Sprout sont concernés par le changement v4. »** Tout portefeuille ou script qui produisait encore des transactions v4, y compris les transactions transparentes uniquement et les transactions Sapling, a cessé de fonctionner. Les transactions v4 en attente sont devenues invalides lors de l’activation ; les signer à nouveau ne suffit pas à les rendre valides.
- **« Les paramètres basés sur le nombre de blocs restent les mêmes. »** Tout ce qui est mesuré en blocs (confirmations, expiration, délais de verrouillage, délais d’attente) s’écoule désormais trois fois plus vite en temps réel.

## Glossaire

| Terme | Signification en langage courant |
|---|---|
| Intervalle cible entre les blocs | Temps moyen entre les blocs visé par l’ajustement de la difficulté : 25 secondes depuis NU7 |
| Subvention de bloc | Nouveaux ZEC créés dans chaque bloc, répartis entre le mineur et les flux du fonds de développement |
| Action protégée | Unité de travail protégé dans une transaction (une action Orchard ou Ironwood, ou une entrée ou sortie Sapling) |
| Mécanisme de durabilité du réseau (NSM) | Règles qui retirent une partie des frais de la circulation et les réémettent aux futurs mineurs |
| Solde de valeur NSM | Total public évolutif des ZEC retirés de la circulation et en attente de réémission |
| Transaction de version 4 | Format de transaction datant de Sapling, rendu invalide par NU7 ; les versions v5 et v6 restent valides |
| Identifiant de branche de consensus | Numéro qui identifie un ensemble de règles de consensus ; les signatures s’y engagent, de sorte qu’une transaction signée selon les anciennes règles est invalide selon les nouvelles |

## Questions fréquentes

<FaqItem q="Quand NU7 a-t-elle été activée ?">

Au bloc 3,543,405 de Mainnet, le 6 novembre 2026 à 02:34 UTC. Testnet a été activé plus tôt, au bloc 4,465,026, le 4 octobre 2026.

</FaqItem>

<FaqItem q="La récompense de bloc a-t-elle changé ?">

Par bloc, oui : 0.52083333 ZEC au lieu de 1.5625 ZEC. Par jour, non : environ 1,800 ZEC dans les deux cas.

</FaqItem>

<FaqItem q="Mon Sprout ZEC a-t-il disparu ?">

Il n’est plus possible de le déplacer, car les dépenses Sprout nécessitent des transactions v4, désormais invalides. Consultez [Récupérer des fonds](../using-zcash/recovering-funds) pour savoir ce que cela signifie en pratique.

</FaqItem>

<FaqItem q="Ai-je besoin d’un nouveau portefeuille ?">

Vous avez besoin d’une version de portefeuille compatible avec NU7. La page [Portefeuilles](../using-zcash/wallets) de ZecHub indique quels portefeuilles sont compatibles avec NU7.

</FaqItem>

<FaqItem q="Quand la réémission des frais commence-t-elle ?">

Au bloc 8,939,664 de Mainnet, vers février 2031 selon les prévisions, si les blocs conservent une moyenne de 25 secondes.

</FaqItem>

<FaqItem q="Pourquoi NU7 a-t-elle renoncé à un nouveau format de transaction ?">

Pour éviter aux portefeuilles et aux analyseurs une deuxième migration juste après le format v6 de Ironwood, et parce que le partage des frais est calculé par bloc, ce qui ne nécessitait aucun nouveau champ de transaction.

</FaqItem>

## Vérifiez votre compréhension

1. Pourquoi l’émission quotidienne de ZEC reste-t-elle identique après NU7 ?
2. Que deviennent les 60 % des frais retirés de la circulation ?
3. Pourquoi les fonds Sprout ne peuvent-ils plus être dépensés après NU7 ?
4. Pourquoi un nœud qui n’a jamais été mis à niveau présente-t-il un risque particulier lors de cette mise à niveau ?

**Réponses :** (1) la subvention par bloc a été réduite au tiers, tandis que les blocs sont trois fois plus fréquents ; (2) ils sont ajoutés au solde de valeur NSM et réémis aux mineurs à partir du bloc 8,939,664 ; (3) les dépenses Sprout n’existent qu’au format v4, rendu invalide par NU7 ; (4) ZIP 259 a levé l’arrêt automatique, si bien qu’un ancien nœud peut continuer à fonctionner sur la mauvaise chaîne.

## Ressources

- [ZIP 259 : Déploiement de la mise à niveau du réseau NU7](https://zips.z.cash/zip-0259)
- [ZIP 218 : Intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)
- [ZIP 235 : Retirer 60 % des frais de transaction de la circulation](https://zips.z.cash/zip-0235)
- [ZIP 237 : Mécanisme de durabilité du réseau : une émission qui préserve les halvings](https://zips.z.cash/zip-0237)
- [ZIP 2003 : Interdire les transactions de version 4](https://zips.z.cash/zip-2003)
- [Zebra Notes de version 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum communautaire : NU7 chronologie](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Pages connexes

| Page | Pourquoi cette page est connexe |
|---|---|
| [Ironwood](./Ironwood.md) | la mise à niveau précédente de la série, qui a introduit les transactions v6 |
| [Ce que changent réellement les blocs de 25 secondes](../research/what-25-second-blocks-actually-change) | une analyse approfondie de la rapidité des blocs |
| [Mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md) | fonctionnement du retrait et de la réémission des frais NU7 après l’activation, avec les chiffres |
| [Sprout](./Sprout.md) | le pool NU7 qui a été retiré |
| [Récupérer des fonds](../using-zcash/recovering-funds) | conséquences du gel Sprout sur les anciens fonds |
| [Transactions](../using-zcash/transactions) | expiration et confirmations après NU7 |

---

---

Série : index des [Mises à niveau du réseau](../start-here/network-upgrades) · Précédente : [Ironwood](../zcash-tech/ironwood)
