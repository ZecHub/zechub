<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU7

NU7 a été activé sur le réseau principal de Zcash au bloc 3 543 405 le 6 novembre 2026 (02:34 UTC ; dans la soirée du 5 novembre dans les fuseaux horaires américains), et est en vigueur depuis.

> **Historique.** Cette page décrit NU7 telle qu’elle était lors de son activation le 6 novembre 2026. Les mises à niveau du réseau ultérieures ont peut-être modifié ces règles. Pour connaître l’état actuel, consultez [Mises à niveau du réseau](/start-here/network-upgrades).

NU7 est une mise à niveau du réseau Zcash [](../start-here/network-upgrades), déployée par [ZIP 259](https://zips.z.cash/zip-0259). Elle a réduit le temps entre les blocs de 75 secondes à 25 secondes, plafonné le nombre d’actions protégées pouvant tenir dans un bloc, commencé à retirer de la circulation 60 % des frais de transaction afin qu’ils puissent être réémis aux futurs mineurs, et rendu invalides les transactions de version 4, ce qui a rendu inutilisable l’ancien pool Sprout. Elle n’a pas introduit de nouveau format de transaction. Son identifiant de branche de consensus est `0x77190ad9`.

## En bref

| | |
|---|---|
| **Activation** | Bloc 3 543 405 du Mainnet, le 6 novembre 2026 à 02:34 UTC. Testnet : bloc 4 465 026, le 4 octobre 2026 |
| **Déployée par** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Identifiant de branche de consensus** | 77190ad9 |
| **Principaux changements** | Blocs de 25 secondes ([ZIP 218](https://zips.z.cash/zip-0218)), limites d’actions protégées, mécanisme de durabilité du réseau ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transactions de version 4 interdites ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subvention de bloc** | 0,52083333 ZEC par bloc, contre 1,5625 auparavant. Environ 1 800 ZEC sont toujours émis par jour |
| **Frais** | 60 % des frais de chaque bloc sont retirés de la circulation et réémis aux mineurs à partir du bloc 8 939 664 (prévu aux alentours de février 2031) |
| **Sprout** | Impossible à dépenser, car seules les transactions de version 4 peuvent le dépenser |
| **Logiciel** | Zebra 7.0.0 ou version ultérieure. Il n’existe aucune version zcashd prenant en charge NU7 |

## Pourquoi est-ce important ?

Avant NU7, il fallait attendre 75 secondes en moyenne pour obtenir une première confirmation, ce qui est long à la caisse d’un magasin, pour un dépôt sur un exchange ou pour un échange inter-chaînes. NU7 a ramené ce délai à environ 25 secondes sans émettre davantage de ZEC : la récompense par bloc a été réduite au tiers, de sorte que l’émission quotidienne est restée identique. Il s’agit également de la première mise à niveau à ajouter un mécanisme destiné à financer la sécurité du réseau après la diminution des récompenses de bloc.

Vous découvrez Zcash ? Commencez par [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash) et [Pools protégés](../using-zcash/shielded-pools), puis revenez ici.

## Analogie visuelle

Imaginez que la chaîne soit une ligne de train. Avant NU7, un train partait toutes les 75 secondes et pouvait transporter autant de passagers qu’il en tenait dans 2 Mo. NU7 fait partir un train toutes les 25 secondes, verse à chaque conducteur un tiers de l’ancienne rémunération afin que le total quotidien reste identique, et limite le nombre de passagers les plus lourds (les actions protégées) pouvant monter dans un train, de sorte qu’aucun train ne prenne trop de temps à vérifier.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ce que NU7 a changé

### Intervalle cible de 25 secondes entre les blocs (ZIP 218)

- L’ajustement de la difficulté vise désormais un bloc toutes les **25 secondes** au lieu de 75, si bien qu’un bloc arrive trois fois plus souvent.
- La subvention de bloc a été divisée par trois : **0,52083333 ZEC** par bloc pendant la période de halving actuelle (elle était de 1,5625 ZEC). L’émission quotidienne reste d’environ 1 800 ZEC (3 456 blocs par jour au lieu de 1 152).
- Les halvings ont toujours lieu tous les quatre ans. Comme les blocs sont plus rapides, le prochain halving a été avancé au bloc **6 132 390**, prévu aux alentours de la fin novembre 2028 avec un intervalle de 25 secondes (ZIP 259).
- La fenêtre de calcul de la difficulté est passée de 17 à **102 blocs**, de sorte que l’ajustement porte toujours sur une période de durée similaire.
- L’expiration par défaut des transactions est passée de 40 à **120 blocs**, ce qui la maintient à environ 50 minutes.

### Limites d’actions protégées (ZIP 218)

Chaque bloc dispose désormais d’un budget partagé et de plafonds par pool :

| Limite | Par bloc |
|---|---|
| Toutes les actions protégées confondues entre les pools | 330 |
| Actions Orchard | 330 |
| Actions Ironwood | 330 |
| Entrées + sorties Sapling | 300 |
| Sprout JoinSplits | Aucune autorisée |

Avant NU7, un bloc complet de 2 Mo pouvait contenir environ 617 actions Orchard ou Ironwood, ou environ 2 107 sorties Sapling, sans aucune limite par pool. ZIP 218 fixe les nouveaux plafonds afin que, même avec trois fois plus de blocs, le pire scénario pour les nœuds et pour la synchronisation des portefeuilles soit moins coûteux qu’avant (par exemple, la bande passante maximale de synchronisation protégée des clients légers passe d’environ 271 à 169 Mo par jour), tandis que le débit du protocole Orchard fait plus que doubler (d’environ 2,9 à 6,6 transactions par seconde pour les transactions à 2 actions).

### Mécanisme de durabilité du réseau (ZIP 235 + ZIP 237)

- **Retrait des frais (ZIP 235) :** 60 % des frais de transaction de chaque bloc sont retirés de la circulation ; les 40 % restants reviennent au mineur comme auparavant. Contrairement à une destruction, les ZEC retirés sont comptabilisés afin de pouvoir être réémis ultérieurement.
- **Réémission (ZIP 237) :** les ZEC retirés sont conservés dans un état public de consensus appelé solde de valeur du NSM. Il a été initialisé à NU7 avec les valeurs que les mineurs n’avaient pas réclamées par le passé. À partir du bloc **8 939 664** (prévu aux alentours de février 2031), une portion fixe de ce solde est émise à chaque bloc, en plus de l’émission normale prévue par le calendrier de halving.
- Le plafond de l’offre n’augmente pas. Lorsque le solde est nul, l’émission suit exactement l’ancien calendrier de halving.
- NU7 n’a **pas** déployé [ZIP 233](https://zips.z.cash/zip-0233) (retrait volontaire par les utilisateurs) ni [ZIP 234](https://zips.z.cash/zip-0234) (remplacement des halvings par une courbe progressive). Les votes des détenteurs de jetons ont retenu la conception qui préserve les halvings dans ZIP 237.
- Les chiffres (la réserve initiale de 368,58 ZEC, la fraction réémise par bloc, la raison pour laquelle l’opération commence au bloc 8 939 664) figurent sur la page consacrée au [Mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md).

### Transactions de version 4 interdites (ZIP 2003)

- À partir de NU7, toutes les transactions de version 4 sont invalides : non seulement les transferts Sprout, mais aussi les transactions utilisant uniquement des adresses transparentes et celles de Sapling créées au format v4. Les transactions de version 5 (NU5) et de version 6 ([Ironwood](../zcash-tech/ironwood)) restent inchangées.
- Les transferts Sprout n’existent qu’au format v4 ; le pool [Sprout](../zcash-tech/sprout) ne peut donc plus être dépensé. Consultez [Récupération des fonds](../using-zcash/recovering-funds).

### Changements mineurs

- Révisions des règles relatives aux fonds de développement afin que les flux de financement fonctionnent avec des blocs de 25 secondes ([ZIP 207](https://zips.z.cash/zip-0207), révision 2 ; [ZIP 214](https://zips.z.cash/zip-0214), révision 3), ainsi qu’une mise à jour de la liste des adresses des flux de financement ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Les nœuds NU7 annoncent la version **170190** du protocole réseau sur le Mainnet et déconnectent les pairs plus anciens après l’activation.

## Ce que NU7 n’a pas fait

- **Pas de nouveau format de transaction.** NU7 a délibérément évité une nouvelle migration des portefeuilles et des analyseurs juste après l’introduction des transactions v6 par Ironwood.
- **Aucune modification du plafond de l’offre ni du rythme de halving quadriennal.**
- **Aucune modification de la maturité de coinbase.** Les pièces minées doivent toujours attendre 100 blocs avant de pouvoir être dépensées (désormais environ 42 minutes au lieu de 2 heures).
- **Aucun nouveau pool protégé.** Ironwood (NU6.3) reste le pool le plus récent ; Orchard reste réservé aux dépenses, comme c’est le cas depuis Ironwood.

## Ce que chaque groupe devait faire

- **Opérateurs de nœuds :** exécutez [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ou une version ultérieure. Zebra 7 migre sa base de données du format v28 au format v29 au premier démarrage, et Zebra 6.x ne peut pas lire v29 ; sauvegardez donc `state/v28` avant la mise à niveau. `zcashd` n’a pas de version NU7 (sa dernière version est la 6.20.0, de juin 2026) ; le guide de migration de l’API [zcashd du livre Zebra](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) associe chaque RPC `zcashd` à Zebra, [Zallet](../zcash-tech/zallet) ou à son remplacement. Consultez [Nœuds complets](../zcash-tech/full-nodes) et le guide [renforcé Zebra](../guides/hardened-zebrad).
- **Portefeuilles :** cessez de créer des transactions v4, utilisez l’expiration par défaut de 120 blocs, conservez la profondeur d’ancrage de 3 blocs (soit environ 1,25 minute) et respectez les limites d’actions par bloc. Une transaction qui dépasse à elle seule une limite ne pourra jamais être minée.
- **Utilisateurs de portefeuilles matériels :** l’appareil de signature doit aussi prendre en charge NU7, et pas seulement l’application mobile ou de bureau. Keystone ne pouvait pas signer les transactions Zcash après l’activation avant la version du micrologiciel [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026) ; consultez le guide [Keystone](../guides/keystone-zashi).
- **Exchanges et services de paiement :** une confirmation prend désormais 25 secondes, si bien que le même nombre de confirmations couvre un tiers du temps. Vérifiez à nouveau le nombre de confirmations requis pour les dépôts en fonction du délai et du niveau de sécurité que vous souhaitez réellement, plutôt que de conserver par habitude l’ancien nombre.
- **Mineurs et pools :** les logiciels de minage et les modèles doivent utiliser la nouvelle subvention, la répartition des frais et les limites d’actions ; les blocs construits selon les anciennes règles sont rejetés.

## Erreurs courantes

- **« Mon ancien nœud fonctionne encore, donc tout va bien. »** Pour NU7 seulement, ZIP 259 a dérogé à la règle habituelle qui oblige les logiciels antérieurs à une mise à niveau à s’arrêter avant l’activation. Un Zebra 6.x ou un nœud `zcashd` peut rester en ligne avec les anciennes règles et se retrouver discrètement écarté de la véritable chaîne. Vérifiez que la hauteur indiquée par votre nœud dépasse 3 543 405 et qu’elle correspond à celle d’un explorateur de blocs.
- **« Des blocs plus rapides signifient que davantage de ZEC sont émis. »** Non. La subvention par bloc a été réduite au tiers, de sorte que l’émission quotidienne reste inchangée.
- **« 60 % des frais sont détruits à jamais. »** Non. Ils sont retirés puis réémis aux mineurs par le NSM ; le plafond de l’offre ne change pas.
- **« Seuls les utilisateurs de Sprout sont concernés par le changement v4. »** Tout portefeuille ou script qui produisait encore des transactions v4, y compris celles utilisant uniquement des adresses transparentes et celles de Sapling, a cessé de fonctionner. Les transactions v4 en attente sont devenues invalides lors de l’activation, et les signer de nouveau ne suffit pas à les rendre valides.
- **« Les paramètres exprimés en nombre de blocs restent les mêmes. »** Tout ce qui est mesuré en blocs (confirmations, expiration, délais de verrouillage, délais d’attente) passe désormais trois fois plus vite en temps réel.

## Glossaire

| Terme | Définition en langage courant |
|---|---|
| Intervalle cible entre les blocs | Temps moyen entre les blocs visé par l’ajustement de la difficulté : 25 secondes depuis NU7 |
| Subvention de bloc | Nouveaux ZEC créés dans chaque bloc, répartis entre le mineur et les flux du fonds de développement |
| Action protégée | Unité de travail protégé dans une transaction (une action Orchard ou Ironwood, ou une entrée ou sortie Sapling) |
| Mécanisme de durabilité du réseau (NSM) | Règles qui retirent une partie des frais de la circulation et la réémettent aux futurs mineurs |
| Solde de valeur du NSM | Total public cumulé des ZEC retirés de la circulation et en attente de réémission |
| Transaction de version 4 | Format de transaction datant de Sapling, rendu invalide par NU7 ; les versions v5 et v6 restent valides |
| Identifiant de branche de consensus | Numéro qui identifie un ensemble de règles de consensus ; les signatures s’y engagent, de sorte qu’une transaction signée selon les anciennes règles est invalide selon les nouvelles |

## Questions fréquentes

<FaqItem q="When did NU7 activate?">

Sur le Mainnet, au bloc 3 543 405, le 6 novembre 2026 à 02:34 UTC. Le Testnet a été activé plus tôt, au bloc 4 465 026, le 4 octobre 2026.

</FaqItem>

<FaqItem q="Did the block reward change?">

Par bloc, oui : 0,52083333 ZEC au lieu de 1,5625 ZEC. Par jour, non : environ 1 800 ZEC dans les deux cas.

</FaqItem>

<FaqItem q="Is my Sprout ZEC gone?">

Il n’est plus possible de le déplacer, car les dépenses Sprout nécessitent des transactions v4, qui sont désormais invalides. Consultez [Récupération des fonds](../using-zcash/recovering-funds) pour savoir ce que cela signifie concrètement.

</FaqItem>

<FaqItem q="Do I need a new wallet?">

Vous avez besoin d’une version de portefeuille compatible avec NU7. La page [Portefeuilles](../using-zcash/wallets) de ZecHub indique quels portefeuilles sont compatibles avec NU7.

</FaqItem>

<FaqItem q="When does fee reissuance start?">

Au bloc 8 939 664 du Mainnet, une date prévue aux alentours de février 2031 si les blocs conservent une moyenne de 25 secondes.

</FaqItem>

<FaqItem q="Why did NU7 skip a new transaction format?">

Pour éviter aux portefeuilles et aux analyseurs une deuxième migration juste après le format v6 de Ironwood, et parce que le partage des frais est calculé par bloc, aucun nouveau champ de transaction n’était nécessaire.

</FaqItem>

## Vérifiez votre compréhension

1. Pourquoi l’émission quotidienne de ZEC reste-t-elle identique après NU7 ?
2. Que deviennent les 60 % de frais retirés de la circulation ?
3. Pourquoi les fonds Sprout ne peuvent-ils plus être dépensés après NU7 ?
4. Pourquoi un nœud qui n’a jamais été mis à niveau présente-t-il un risque particulier lors de cette mise à niveau ?

**Réponses :** (1) la subvention par bloc a été réduite au tiers tandis que les blocs sont devenus trois fois plus fréquents ; (2) les frais sont ajoutés au solde de valeur du NSM et réémis aux mineurs à partir du bloc 8 939 664 ; (3) les dépenses Sprout n’existent qu’au format v4, que NU7 a rendu invalide ; (4) ZIP 259 a dérogé à l’arrêt automatique, si bien qu’un ancien nœud peut continuer à fonctionner sur la mauvaise chaîne.

## Ressources

- [ZIP 259 : déploiement de la mise à niveau du réseau NU7](https://zips.z.cash/zip-0259)
- [ZIP 218 : intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)
- [ZIP 235 : retrait de 60 % des frais de transaction de la circulation](https://zips.z.cash/zip-0235)
- [ZIP 237 : mécanisme de durabilité du réseau : émission préservant les halvings](https://zips.z.cash/zip-0237)
- [ZIP 2003 : interdiction des transactions de version 4](https://zips.z.cash/zip-2003)
- [Zebra Notes de version 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [Zcash Forum communautaire : calendrier NU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)

## Pages connexes

| Page | Pourquoi est-elle liée ? |
|---|---|
| [Ironwood](./Ironwood.md) | La mise à niveau précédente de la série, qui a introduit les transactions v6 |
| [Ce que changent réellement les blocs de 25 secondes](../research/what-25-second-blocks-actually-change) | Une analyse plus approfondie de la réduction du temps entre les blocs |
| [Mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md) | Le fonctionnement du retrait des frais et de leur réémission NU7 lors de l’activation, chiffres à l’appui |
| [Sprout](./Sprout.md) | Le pool NU7 qui a été retiré |
| [Récupération des fonds](../using-zcash/recovering-funds) | Les conséquences du gel de Sprout pour les anciens fonds |
| [Transactions](../using-zcash/transactions) | Expiration et confirmations après NU7 |

---

---

Série : index des [Mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [Ironwood](../zcash-tech/ironwood)
