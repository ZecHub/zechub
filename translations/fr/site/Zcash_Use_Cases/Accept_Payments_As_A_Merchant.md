# Accepter des paiements en tant que commerçant avec Zcash

<span>Débutant - 5 min</span>

Acceptez ZEC dans votre boutique sans publier vos revenus, les achats de vos clients ni l'historique de vos commandes. Sur une blockchain transparente, tout le monde peut lire ces trois informations. Une Zcash payment protégée ne révèle rien sur l'identité du payeur ou du bénéficiaire, ni sur le montant, ce qui vous permet de garder vos comptes privés.

Ce guide s'adresse aux boutiques en ligne, aux prestataires de services et aux petites entreprises qui souhaitent accepter des cryptomonnaies sans exposer leur activité au public.

## Pourquoi les paiements protégés conviennent aux commerçants

Les blockchains publiques transforment chaque vente en information publique. Toute personne qui connaît votre adresse de paiement peut suivre vos revenus, vos jours les plus chargés et vos clients réguliers, ainsi que relier l'achat d'un client au reste de l'historique de son portefeuille.

Les Zcash payments protégées chiffrent l'expéditeur, le destinataire et le montant. Les clients préservent la confidentialité de leurs achats, et vos concurrents ne peuvent pas lire vos revenus sur la chaîne.

## Ce dont vous avez besoin

- Un portefeuille compatible avec les Zcash protégées et les adresses unifiées. Consultez le [répertoire des portefeuilles](/wallets).
- Un moyen de présenter les détails du paiement : une procédure manuelle pour quelques commandes, ou un prestataire de paiement pour une boutique très fréquentée.
- Un moyen simple d'associer chaque paiement à une commande.

## Comment accepter les paiements

### Étape 1 : Choisissez votre mode de paiement

Pour quelques commandes par semaine, un portefeuille suffit. Pour une boutique en ligne, utilisez un prestataire qui crée la facture et vérifie le paiement pour vous. Le plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) et les [prestataires de paiement](/payment-processors) répertoriés sur le wiki prennent tous deux en charge les paiements protégés.

### Étape 2 : Créez une adresse de réception protégée

Générez une adresse unifiée qui comprend un récepteur protégé, et gardez-la séparée des adresses transparentes. Si votre portefeuille peut créer une nouvelle adresse pour chaque commande, faites-le. Chaque commande aura ainsi sa propre adresse, et vous pourrez distinguer les paiements sans outils supplémentaires.

### Étape 3 : Présentez des instructions de paiement claires

Pour chaque commande, indiquez au client :

- L'adresse, sous forme de texte et de code QR
- Le montant exact en ZEC, avec une note précisant la durée de validité du prix indiqué
- Une référence de commande, si vous souhaitez que le client ajoute un mémo

### Étape 4 : Associez les paiements aux commandes

Utilisez l'une de ces méthodes, par ordre de fiabilité :

- Une adresse distincte pour chaque commande
- Un montant unique pour chaque commande
- Un mémo contenant l'identifiant de la commande, par exemple Commande nº 4821

Les expéditeurs ne sont pas tenus d'ajouter un mémo ; ne vous fiez donc pas uniquement aux mémos.

### Étape 5 : Confirmez le paiement

Surveillez votre portefeuille ou votre prestataire afin de repérer le paiement protégé entrant et de l'associer à la commande. Zcash produit un bloc environ toutes les 25 secondes. Déterminez le nombre de confirmations nécessaires avant l'expédition et demandez-en davantage pour les commandes de valeur élevée.

### Étape 6 : Tenez vos comptes

Vous n'avez pas besoin d'exposer votre registre pour tenir votre comptabilité. Une clé pour lecture seule donne à un comptable un accès en lecture seule aux paiements entrants et ne lui permet pas de dépenser vos fonds. Le [guide de tenue des comptes](/zcash-use-cases/keeping-records-with-shielded-zec) explique comment configurer cela.

## Erreurs courantes à éviter

- **Accepter des paiements à une adresse transparente.** Les montants et l'historique deviennent publics.
- **Publier des identifiants de transaction ou des preuves de paiement.** Une preuve partagée peut relier un client à un paiement précis.
- **Relier l'identité des clients aux données on-chain.** Conservez les détails des commandes dans votre propre système, pas dans des publications publiques.
- **Vous fier uniquement aux mémos.** Les clients peuvent les oublier ; associez-les donc à des adresses ou à des montants propres à chaque commande.
- **Envoyer des revenus protégés à des adresses transparentes.** Cela expose le montant lorsque les fonds sont transférés.

## Rubriques connexes

- [Portefeuilles](/wallets)
- [Prestataires de paiement](/payment-processors)
- [Qui peut voir vos Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progression

**Étape 4 sur 8**

Vous pouvez désormais gérer des paiements privés pour votre entreprise.

## Étape suivante

- [Gérer une trésorerie communautaire privée](/zcash-use-cases/private-community-treasury)
