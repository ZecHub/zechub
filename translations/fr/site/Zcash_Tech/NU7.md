<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU7.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# NU7

NU7 a été activé sur le réseau principal Zcash au bloc 3,543,405, le 6 novembre 2026 (02:34 UTC ; dans la soirée du 5 novembre dans les fuseaux horaires des États-Unis), et est actif depuis.

> **Historique.** Cette page décrit NU7 tel qu’il était lors de son activation, le 6 novembre 2026. Des mises à niveau ultérieures du réseau ont peut-être modifié ces règles. Pour connaître l’état actuel, consultez l’[index des mises à niveau du réseau](/start-here/network-upgrades).

NU7 est une mise à niveau du réseau Zcash [](../start-here/network-upgrades), déployée par [ZIP 259](https://zips.z.cash/zip-0259). Elle a réduit l’intervalle entre les blocs de 75 à 25 secondes, limité le nombre d’actions protégées pouvant être incluses dans un bloc, commencé à retirer de la circulation 60 % des frais de transaction afin qu’ils puissent être réémis aux futurs mineurs, et rendu les transactions de version 4 invalides, ce qui a mis fin à l’ancien pool Sprout. Elle n’a pas introduit de nouveau format de transaction. Son identifiant de branche de consensus est `0x77190ad9`.

## En bref

| | |
|---|---|
| **Activation** | Bloc 3,543,405 du réseau principal, le 6 novembre 2026 à 02:34 UTC. Réseau de test : bloc 4,465,026, le 4 octobre 2026 |
| **Déploiement** | [ZIP 259](https://zips.z.cash/zip-0259) |
| **Identifiant de branche de consensus** | 77190ad9 |
| **Principales modifications** | Blocs de 25 secondes ([ZIP 218](https://zips.z.cash/zip-0218)), limites d’actions protégées, mécanisme de durabilité du réseau ([ZIP 235](https://zips.z.cash/zip-0235), [ZIP 237](https://zips.z.cash/zip-0237)), transactions de version 4 interdites ([ZIP 2003](https://zips.z.cash/zip-2003)) |
| **Subvention de bloc** | 0.52083333 ZEC par bloc, contre 1.5625 auparavant. Environ 1,800 ZEC sont toujours émis par jour |
| **Frais** | 60 % des frais de chaque bloc sortent de la circulation et sont réémis aux mineurs à partir du bloc 8,939,664 (prévu vers février 2031) |
| **Sprout** | Impossible à dépenser, car seules les transactions de version 4 peuvent le dépenser |
| **Logiciel** | Zebra 7.0.0 ou version ultérieure. Aucune version zcashd ne prend en charge NU7 |

## Pourquoi c’est important

Avant NU7, vous attendiez en moyenne 75 secondes pour une première confirmation, ce qui est long à la caisse d’un magasin, pour un dépôt sur un exchange ou pour un échange inter-chaînes. NU7 a ramené ce délai à environ 25 secondes sans émettre davantage de ZEC : la récompense par bloc a été réduite au tiers, de sorte que l’émission quotidienne est restée inchangée. C’est aussi la première mise à niveau à ajouter un mécanisme destiné à financer la sécurité du réseau après la diminution des récompenses de bloc.

Vous découvrez Zcash ? Commencez par [Qu’est-ce que ZEC et Zcash](../start-here/what-is-zec-and-zcash) et les [pools protégés](../using-zcash/shielded-pools), puis revenez ici.

## Analogie visuelle

Imaginez la chaîne comme une ligne de train. Avant NU7, un train partait toutes les 75 secondes et pouvait transporter autant de passagers qu’il en tenait dans 2 MB. NU7 fait partir un train toutes les 25 secondes, verse à chaque conducteur un tiers de l’ancien tarif pour que le total quotidien reste identique, et limite le nombre de passagers les plus lourds (les actions protégées) pouvant monter dans un train, afin qu’aucun train ne mette trop de temps à être contrôlé.

![NU7 in four panels: blocks are three times faster and new ZEC per day stays the same; 60% of fees go into a public reserve for rewards from 2031; the legacy Sprout pool from 2016 can no longer be spent; 98.9% of voting ZEC chose to keep halvings](https://raw.githubusercontent.com/ZecHub/zechub/main/site/Zcash_Tech/assets/nu7-four-changes.png)

## Ce que NU7 a changé

### Intervalle cible de 25 secondes entre les blocs (ZIP 218)

- L’ajustement de la difficulté vise désormais un bloc toutes les **25 secondes** au lieu de 75, de sorte qu’un bloc arrive trois fois plus souvent.
- La subvention de bloc a été divisée par trois : **0.52083333 ZEC** par bloc pendant la période de halving actuelle (contre 1.5625 ZEC auparavant). L’émission quotidienne reste d’environ 1,800 ZEC (3,456 blocs par jour au lieu de 1,152).
- Les halvings ont toujours lieu tous les quatre ans. Comme les blocs sont plus rapides, le prochain halving a été avancé au bloc **6,132,390**, prévu vers la fin novembre 2028 avec un intervalle de 25 secondes (ZIP 259).
- La fenêtre de calcul de la difficulté est passée de 17 à **102 blocs**, de sorte que l’ajustement porte toujours sur une période similaire.
- L’expiration par défaut des transactions est passée de 40 à **120 blocs**, ce qui la maintient à environ 50 minutes.

### Limites des actions protégées (ZIP 218)

Chaque bloc dispose désormais d’un budget partagé et de limites par pool :

| Limite | Par bloc |
|---|---|
| Toutes les actions protégées, tous pools confondus | 330 |
| Actions Orchard | 330 |
| Actions Ironwood | 330 |
| Entrées + sorties Sapling | 300 |
| Sprout JoinSplits | aucune autorisée |

Avant NU7, un bloc complet de 2 MB pouvait contenir environ 617 actions Orchard ou Ironwood, ou environ 2,107 sorties Sapling, sans limites par pool. ZIP 218 fixe les nouvelles limites de sorte que, même avec trois fois plus de blocs, le pire scénario pour les nœuds et la synchronisation des portefeuilles soit moins contraignant qu’auparavant (par exemple, la bande passante maximale de synchronisation protégée des clients légers passe d’environ 271 à 169 MB par jour), tandis que le débit du protocole Orchard fait plus que doubler (d’environ 2.9 à 6.6 transactions par seconde pour des transactions à 2 actions).

### Mécanisme de durabilité du réseau (ZIP 235 + ZIP 237)

- **Retrait des frais (ZIP 235) :** 60 % des frais de transaction de chaque bloc sont retirés de la circulation ; les 40 % restants vont au mineur comme auparavant. Contrairement à une destruction, les ZEC retirés sont comptabilisés afin de pouvoir être réémis ultérieurement.
- **Réémission (ZIP 237) :** les ZEC retirés sont conservés dans un état public du consensus appelé solde de valeur NSM. Il a été initialisé à NU7 avec les valeurs que les mineurs n’avaient pas réclamées par le passé. À partir du bloc **8,939,664** (prévu vers février 2031), une part fixe de ce solde est émise à chaque bloc, en plus de l’émission normale prévue par le calendrier des halvings.
- Le plafond d’émission n’augmente pas. Lorsque le solde est nul, l’émission suit exactement l’ancien calendrier des halvings.
- NU7 n’a **pas** déployé [ZIP 233](https://zips.z.cash/zip-0233) (retrait volontaire par les utilisateurs) ni [ZIP 234](https://zips.z.cash/zip-0234) (remplacement des halvings par une courbe progressive). Les sondages auprès des détenteurs de ZEC ont choisi le modèle qui préserve les halvings dans ZIP 237.
- Les chiffres (la réserve initiale de 368.58 ZEC, la fraction réémise par bloc et la raison pour laquelle cela commence au bloc 8,939,664) figurent sur la page consacrée au [mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md).

### Transactions de version 4 interdites (ZIP 2003)

- À partir de NU7, toute transaction de version 4 est invalide : non seulement les transferts Sprout, mais aussi les transactions uniquement transparentes et celles de Sapling créées au format v4. Les transactions de version 5 (NU5) et de version 6 ([Ironwood](../zcash-tech/ironwood)) restent inchangées.
- Les transferts Sprout n’existent qu’au format v4. Le pool [Sprout](../zcash-tech/sprout) ne peut donc plus être dépensé. Consultez la page [Récupération de fonds](../using-zcash/recovering-funds).

### Autres changements mineurs

- Révision des règles du fonds de développement afin que les flux de financement fonctionnent avec des blocs de 25 secondes (révision 2 de [ZIP 207](https://zips.z.cash/zip-0207), révision 3 de [ZIP 214](https://zips.z.cash/zip-0214)), et mise à jour d’une liste d’adresses de flux de financement ([ZIP 2008](https://zips.z.cash/zip-2008)).
- Les nœuds NU7 annoncent la version **170190** du protocole réseau sur le réseau principal et déconnectent les pairs qui utilisent une version plus ancienne après l’activation.

## Ce que NU7 n’a pas fait

- **Aucun nouveau format de transaction.** NU7 a délibérément évité une nouvelle migration des portefeuilles et des analyseurs juste après l’introduction des transactions v6 par Ironwood.
- **Aucune modification du plafond d’émission ni du rythme quadriennal des halvings.**
- **Aucune modification du délai de maturité de la coinbase.** Les pièces minées doivent toujours attendre 100 blocs avant de pouvoir être dépensées (environ 42 minutes maintenant, contre environ 2 heures auparavant).
- **Aucun nouveau pool protégé.** Ironwood (NU6.3) reste le pool le plus récent ; Orchard reste réservé aux dépenses, comme c’est le cas depuis Ironwood.

## Ce que chaque groupe devait faire

- **Opérateurs de nœuds :** exécutez [Zebra 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0) ou une version ultérieure. Zebra 7 convertit sa base de données du format v28 au format v29 au premier démarrage, et Zebra 6.x ne peut pas lire le format v29 ; sauvegardez donc `state/v28` avant la mise à niveau. `zcashd` n’a pas de version NU7 (sa dernière version est la 6.20.0, datant de juin 2026) ; le guide de migration de l’API [zcashd du livre Zebra](https://zebra.zfnd.org/user/zcashd-api-migration-guide.html) indique la correspondance de chaque RPC `zcashd` avec Zebra, [Zallet](../zcash-tech/zallet) ou son remplacement. Consultez [Nœuds complets](../zcash-tech/full-nodes) et le guide [Renforcé Zebra](../guides/hardened-zebrad).
- **Portefeuilles :** cessez de créer des transactions v4, utilisez l’expiration par défaut de 120 blocs, conservez la profondeur d’ancrage de 3 blocs (environ 1,25 minute désormais) et respectez les limites d’actions par bloc. Une transaction qui dépasse à elle seule une limite ne pourra jamais être minée.
- **Utilisateurs de portefeuilles matériels :** l’appareil de signature doit également prendre en charge NU7, et pas seulement l’application mobile ou de bureau. Keystone ne pouvait pas signer les transactions Zcash après l’activation avant la version de micrologiciel [3.2.2](https://github.com/KeystoneHQ/keystone3-firmware/releases/tag/3.2.2) (11 novembre 2026) ; consultez le guide [Keystone](../guides/keystone-zashi).
- **Exchanges et services de paiement :** une confirmation prend désormais 25 secondes ; le même nombre de confirmations couvre donc un tiers du temps. Revérifiez le nombre de confirmations requises pour les dépôts en fonction du délai et du niveau de sécurité souhaités, au lieu de conserver par habitude l’ancien nombre.
- **Mineurs et pools :** les logiciels de minage et les modèles doivent utiliser la nouvelle subvention, la répartition des frais et les limites d’actions ; les blocs construits selon les anciennes règles sont rejetés.

## Erreurs fréquentes

- **« Mon ancien nœud fonctionne toujours, donc tout va bien. »** Pour NU7 seulement, ZIP 259 a dérogé à la règle habituelle qui arrête automatiquement les logiciels antérieurs à la mise à niveau avant l’activation. Un Zebra 6.x ou un nœud `zcashd` peut rester en ligne avec les anciennes règles et s’écarter discrètement de la véritable chaîne. Vérifiez que votre nœud indique une hauteur supérieure à 3,543,405 et correspond à celle d’un explorateur de blocs.
- **« Des blocs plus rapides signifient davantage de ZEC émis. »** Non. La subvention par bloc a été réduite au tiers, donc l’émission quotidienne est inchangée.
- **« 60 % des frais sont détruits pour toujours. »** Non. Ils sont retirés puis réémis aux mineurs par le NSM ; le plafond d’émission reste inchangé.
- **« Seuls les utilisateurs Sprout sont concernés par la modification du format v4. »** Tout portefeuille ou script qui produisait encore des transactions v4, y compris des transactions uniquement transparentes et des transactions Sapling, a cessé de fonctionner. Les transactions v4 en attente sont devenues invalides à l’activation, et les signer à nouveau ne suffit pas à les rendre valides.
- **« Les paramètres exprimés en nombre de blocs restent les mêmes. »** Tout ce qui est mesuré en blocs (confirmations, expiration, délais de verrouillage, délais d’attente) s’écoule désormais trois fois plus vite en temps réel.

## Glossaire

| Terme | Définition en langage courant |
|---|---|
| Intervalle cible entre les blocs | Le délai moyen entre les blocs visé par l’ajustement de la difficulté : 25 secondes depuis NU7 |
| Subvention de bloc | Les nouveaux ZEC créés dans chaque bloc, répartis entre le mineur et les flux du fonds de développement |
| Action protégée | Une unité de travail protégé dans une transaction (une action Orchard ou Ironwood, ou une entrée ou sortie Sapling) |
| Mécanisme de durabilité du réseau (NSM) | Les règles qui retirent une partie des frais de la circulation et les réémettent aux futurs mineurs |
| Solde de valeur NSM | Le total public courant des ZEC retirés de la circulation et en attente de réémission |
| Transaction de version 4 | Le format de transaction datant de Sapling, rendu invalide par NU7 ; les versions 5 et 6 restent valides |
| Identifiant de branche de consensus | Le numéro qui identifie un ensemble de règles de consensus ; les signatures l’incluent, de sorte qu’une transaction signée selon les anciennes règles est invalide selon les nouvelles |

## Questions fréquentes

<FaqItem q="Quand NU7 a-t-il été activé ?">

Au bloc 3,543,405 du réseau principal, le 6 novembre 2026 à 02:34 UTC. Le réseau de test a été activé plus tôt, au bloc 4,465,026, le 4 octobre 2026.

</FaqItem>

<FaqItem q="La récompense de bloc a-t-elle changé ?">

Par bloc, oui : 0.52083333 ZEC au lieu de 1.5625 ZEC. Par jour, non : environ 1,800 ZEC dans les deux cas.

</FaqItem>

<FaqItem q="Mon Sprout ZEC a-t-il disparu ?">

Il ne peut plus être déplacé, car les dépenses Sprout nécessitent des transactions v4, désormais invalides. Consultez la page [Récupération de fonds](../using-zcash/recovering-funds) pour connaître les conséquences concrètes.

</FaqItem>

<FaqItem q="Ai-je besoin d’un nouveau portefeuille ?">

Vous avez besoin d’une version de portefeuille compatible avec NU7. La page [Portefeuilles](../using-zcash/wallets) de ZecHub indique quels portefeuilles sont compatibles avec NU7.

</FaqItem>

<FaqItem q="Quand la réémission des frais commencera-t-elle ?">

Au bloc 8,939,664 du réseau principal, prévu vers février 2031 si les blocs conservent un intervalle moyen de 25 secondes.

</FaqItem>

<FaqItem q="Pourquoi NU7 a-t-il renoncé à un nouveau format de transaction ?">

Pour éviter aux portefeuilles et aux analyseurs une deuxième migration juste après le format v6 de Ironwood, et parce que le partage des frais est calculé par bloc, sans qu’un nouveau champ de transaction soit nécessaire.

</FaqItem>

## Vérifiez votre compréhension

1. Pourquoi l’émission quotidienne de ZEC reste-t-elle la même après NU7 ?
2. Qu’advient-il des 60 % de frais retirés de la circulation ?
3. Pourquoi les fonds Sprout ne peuvent-ils plus être dépensés après NU7 ?
4. Pourquoi un nœud qui n’a jamais été mis à niveau présente-t-il un risque particulier lors de cette mise à niveau ?

**Réponses :** (1) la subvention par bloc a été réduite au tiers tandis que les blocs sont devenus trois fois plus fréquents ; (2) ils alimentent le solde de valeur NSM et sont réémis aux mineurs à partir du bloc 8,939,664 ; (3) les dépenses Sprout n’existent qu’au format v4, que NU7 a rendu invalide ; (4) ZIP 259 a levé l’arrêt automatique, de sorte qu’un ancien nœud peut continuer à fonctionner sur la mauvaise chaîne.

## Ressources

- [ZIP 259 : déploiement de la mise à niveau du réseau NU7](https://zips.z.cash/zip-0259)
- [ZIP 218 : intervalle cible de 25 secondes entre les blocs](https://zips.z.cash/zip-0218)
- [ZIP 235 : retrait de 60 % des frais de transaction de la circulation](https://zips.z.cash/zip-0235)
- [ZIP 237 : mécanisme de durabilité du réseau : émission préservant les halvings](https://zips.z.cash/zip-0237)
- [ZIP 2003 : interdire les transactions de version 4](https://zips.z.cash/zip-2003)
- [Zebranotes de version 7.0.0](https://github.com/ZcashFoundation/zebra/releases/tag/v7.0.0)
- [ZcashForum communautaire : chronologieNU7](https://forum.zcashcommunity.com/t/nu7-timeline/57655)
- [NU7tableau de préparation](https://cryppit.github.io/nu7-readiness/) : quels portefeuilles, bibliothèques, ponts et échanges peuvent envoyer après NU7, selon les informations publiques (Cryppit ; gratuit, sans clé, en lecture seule)

## Pages associées

| Page | Pourquoi cette page est associée |
|---|---|
| [Ironwood](./Ironwood.md) | la mise à niveau précédente de la série, qui a introduit les transactions v6 |
| [Ce que changent réellement les blocs de 25 secondes](../research/what-25-second-blocks-actually-change) | un examen plus approfondi de la réduction du délai entre les blocs |
| [Mécanisme de durabilité du réseau](./Network_Sustainability_Mechanism.md) | fonctionnement du retrait et de la réémission des frais NU7 activés, avec les chiffres |
| [Sprout](./Sprout.md) | le pool NU7 mis hors service |
| [Récupération de fonds](../using-zcash/recovering-funds) | conséquences du gel de Sprout pour les anciens fonds |
| [Transactions](../using-zcash/transactions) | expiration et confirmations après NU7 |

---

---

Série : index des [mises à niveau du réseau](../start-here/network-upgrades) · Précédent : [Ironwood](../zcash-tech/ironwood)
