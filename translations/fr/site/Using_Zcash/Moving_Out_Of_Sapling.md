<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Moving_Out_Of_Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Retirer ZEC de Sapling

> Une proposition vise à suspendre toutes les dépenses de Sapling à partir du 12 janvier 2027. Rien n’est encore décidé. Si vous détenez des Sapling ZEC, transférez-les vers Ironwood avant cette date.

## En bref

- **Ce qui est proposé :** une suspension temporaire de chaque transaction Sapling à partir du 12 janvier 2027, jusqu’à la mise en service de la récupération quantique.
- **La décision est-elle prise ?** Non. Deux sondages consultatifs se terminent le 5 janvier 2027, et les mineurs doivent adopter le changement.
- **Que faire :** mettez votre portefeuille à jour et transférez vos Sapling ZEC vers Ironwood. ZODL, Zkool, Cake Wallet, Vizor et Nozy le permettent.
- **Qui ne devrait pas attendre :** toute personne ayant exporté des clés depuis zcashd, ou possédant des clés qui ne proviennent pas d’une phrase de récupération qu’elle a conservée.
- **Ce que cela révèle :** le montant qui quitte Sapling est public. L’endroit où il arrive dans Ironwood ne l’est pas.

_Dernière vérification : 28 décembre 2026._

## Détenez-vous des Sapling ZEC ?

Sapling est un ancien pool protégé. Depuis l’activation de [NU8](/zcash-tech/nu8) le 17 décembre 2026, aucune nouvelle ZEC ne peut y entrer, mais les ZEC qui s’y trouvent déjà peuvent encore être dépensées.

Vérifiez si l’une de ces situations s’applique à vous :

- Vous avez reçu des ZEC à une adresse qui commence par `zs`
- Votre portefeuille affiche un solde Sapling, ou une bannière vous invitant à transférer des fonds Sapling
- Vous avez un ancien portefeuille, un fichier `wallet.dat` ou une phrase de récupération que vous n’avez pas ouverte depuis des années

Une adresse unifiée (`u1...`) peut aussi inclure un récepteur Sapling ; en utiliser une ne permet donc pas d’écarter cette possibilité. Le moyen le plus sûr de vérifier consiste à ouvrir le portefeuille dans une application à jour et à le laisser se synchroniser.

Les ZEC dans Ironwood, Orchard ou une adresse transparente ne sont pas concernés par cette proposition.

## Ce qui est proposé

Le 22 décembre 2026, dix organisations Zcash [ont proposé](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414) de suspendre les retraits Sapling à partir du 12 janvier 2027. Sapling utilise un type de courbe elliptique différent de Orchard et de Ironwood, et les attaques les mieux connues contre ce type de courbe se sont rapidement améliorées depuis novembre. La Zcash Foundation affirme n’avoir connaissance d’aucune attaque en cours et indique que celles qui sont connues sont actuellement irréalisables ; la suspension est donc une mesure de précaution. Sapling rouvrirait dès qu’une méthode de récupération résistante aux attaques quantiques serait en service.

| Question | Réponse |
| --- | --- |
| La décision est-elle définitive ? | Non. Les sondages du groupe consultatif communautaire Zcash et des détenteurs de monnaie sont [consultatifs](https://zfnd.org/the-sapling-pause-poll) et se terminent le 5 janvier 2027. Les mineurs doivent également adopter le changement. |
| Que se passe-t-il si je manque la date ? | Si la suspension est mise en place, vous ne pourrez pas dépenser les Sapling ZEC avant la réouverture du pool. Aucune date de réouverture n’est fixée. |
| La récupération me concernera-t-elle ? | Les fonds détenus dans des portefeuilles logiciels standard avec une phrase de récupération devraient pouvoir être récupérés. Certaines clés exportées de zcashd, par exemple avec `z_exportkey`, pourraient ne pas l’être. |

## Quels portefeuilles le permettent aujourd’hui

| Portefeuille | Sapling vers Ironwood | Comment procéder |
| --- | --- | --- |
| [ZODL](https://zodl.com) 3.24 ou version ultérieure (iPhone et Android) | Oui, en un transfert | Laissez-le se synchroniser, puis suivez la proposition sur l’écran d’accueil. Portefeuilles logiciels uniquement. |
| [Zkool](https://github.com/hhanh00/zkool2/releases) 6.40.1 ou version ultérieure | Oui, en plusieurs petits montants | Ouvrez Note Migration. Choisissez Sapling comme source et Ironwood comme destination. |
| [Cake Wallet](https://cakewallet.com) 6.7.0 ou version ultérieure | Automatiquement | Gardez l’application à jour et synchronisée. Vous n’avez aucun bouton à appuyer. |
| [Vizor](https://vizor.cash/) 0.0.73 ou version ultérieure | Oui, en une étape | Suivez la bannière sur l’écran d’accueil. Ne fonctionne pas avec les comptes Keystone ou Ledger. |
| [Nozy](https://www.nozywallet.com/) version bêta pour ordinateur de bureau .13 | Oui, une note à la fois | Ouvrez l’onglet Sapling, appuyez sur Shield Sapling, puis recommencez jusqu’à ce qu’il soit vide. Il faut un nœud Zebra ; cette méthode convient donc aux utilisateurs avancés. |
| Zingo | Pas encore | Zingo PC 3.1.2 et la version mobile 3.1.1 de Zingo ne transfèrent que les fonds Orchard. |
| YWallet | Non | Ce portefeuille ne prend plus en charge Zcash. Restaurez plutôt votre phrase de récupération dans Zkool. |

La prise en charge de Sapling n’est pas confirmée pour Edge, Unstoppable et Noir. Demandez à l’équipe du portefeuille avant de compter sur ces solutions.

## Transférez vos fonds étape par étape

1. **Faites d’abord une sauvegarde.** Vérifiez que vous avez noté votre phrase de récupération.
2. **Mettez votre portefeuille à jour** depuis son site officiel ou la boutique d’applications. Les versions antérieures à NU8 ne peuvent pas envoyer de fonds.
3. **Laissez-le se synchroniser complètement.** Un ancien portefeuille peut mettre du temps. Si le solde semble trop faible, vérifiez la [hauteur de bloc de naissance du portefeuille](/using-zcash/wallet-birthday-height).
4. **Commencez le transfert** en suivant le tableau ci-dessus. Vérifiez le montant et les frais avant de confirmer.
5. **Attendez la confirmation.** Vérifiez ensuite que votre solde Sapling est nul ou presque. De très petits montants peuvent rester si leur valeur est inférieure aux frais.
6. **Communiquez une nouvelle adresse.** Cessez de donner votre adresse `zs` : seuls les ZEC déjà présents dans Sapling peuvent encore y être envoyés.

N’attendez pas le 11 janvier. Un portefeuille volumineux ou ancien peut nécessiter plusieurs transactions.

## Préservez votre confidentialité

Chaque transfert depuis Sapling rend le montant visible sur la chaîne publique. Votre adresse et l’endroit où vont les ZEC dans Ironwood ne sont pas révélés.

- **Un seul transfert** est le plus rapide, mais il révèle le montant total d’un coup
- **De petits montants répartis sur plusieurs jours** révèlent moins d’informations. Zkool peut répartir le transfert pour vous
- **Évitez d’envoyer des fonds à une adresse transparente.** Le montant et votre nouveau solde seraient tous deux publics

Si la date limite approche, effectuer le transfert à temps compte davantage que de le répartir parfaitement.

## Anciens fichiers de portefeuille et clés exportées

Commencez par cette section si vous êtes concerné, car la récupération pourrait ne pas couvrir ces clés.

- **zcashd `wallet.dat`, Zecwallet Lite ou une seule clé Sapling :** utilisez [Argos](https://argos.sovright.com/) 2.1.0 ou une version ultérieure. L’application analyse le fichier ou la clé et envoie les fonds trouvés à l’adresse de votre choix. Utilisez une nouvelle adresse unifiée provenant d’un portefeuille à jour
- **Une phrase de récupération d’un ancien portefeuille :** restaurez-la dans Zkool, puis utilisez Note Migration

Suivez toutes les étapes dans [Récupération de fonds](/using-zcash/recovering-funds).

## Restez vigilant

Les dates limites attirent les escrocs.

- Le transfert se fait dans votre propre portefeuille. Personne n’a besoin de votre phrase de récupération pour vous aider
- Ne saisissez jamais une phrase de récupération ou une clé sur un site web, et n’envoyez jamais ZEC à quelqu’un qui vous propose de le transférer à votre place
- Téléchargez des portefeuilles uniquement depuis leurs pages officielles

## Sources

- [Proposition de suspendre les retraits Sapling le 12 janvier (Zcash forum communautaire](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414))
- [Le sondage sur la suspension Sapling (Zcash Foundation)](https://zfnd.org/the-sapling-pause-poll)
- [ZIP 219 : Désactivation de l’ajout de nouvelles valeurs au pool de valeur de chaîne Sapling](https://zips.z.cash/zip-0219)
- [ZODL 3.24.0 pour Android : journal des modifications](https://github.com/zodl-inc/zodl-android/blob/3.24.0-4530/CHANGELOG.md)
- [ZODL pour iPhone : historique des versions sur l’App Store](https://apps.apple.com/us/app/zodl-zcash-wallet/id1672392439)
- [Zkool journal des modifications](https://github.com/hhanh00/zkool2/blob/main/CHANGELOG.md)
- [Cake Wallet : migration Ironwood](https://docs.cakewallet.com/cryptos/zcash/ironwood-migration)
- [Vizor : migration Sapling](https://github.com/chainapsis/vizor-wallet/blob/release/v0.0.74/docs/sapling-migration.md)
- [Nozy : code source de Sapling vers Ironwood](https://github.com/LEONINE-DAO/Nozy-wallet/blob/v2.4.10/src/sapling_tx.rs)
- [Zingo PC notes de version 3.1.1](https://github.com/zingolabs/zingo-pc/releases/tag/zingo-pc-3.1.1-210)
- [Puis-je protéger : notes par portefeuille avec sources](https://canishield.app/sapling), conservé par l’auteur de cette page

## Pages associées

- [NU8](/zcash-tech/nu8)
- [Ironwood](/zcash-tech/ironwood)
- [Pools protégés](/using-zcash/shielded-pools)
- [Récupération de fonds](/using-zcash/recovering-funds)
- [Portefeuilles](/using-zcash/wallets)
