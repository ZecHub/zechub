# Accepter des paiements en tant que commerçant avec Zcash

<span>Débutant - 5 min</span>

Acceptez ZEC dans votre boutique sans divulguer votre chiffre d’affaires, les achats de vos clients ni l’historique de vos commandes. Sur une blockchain transparente, tout le monde peut consulter ces trois informations. Une Zcash payment protégée ne révèle ni qui a payé, ni qui a reçu le paiement, ni le montant : votre comptabilité reste donc privée.

Ce guide s’adresse aux boutiques en ligne, aux prestataires de services et aux petites entreprises qui souhaitent accepter des cryptomonnaies sans exposer leur activité au public.

## Pourquoi les paiements protégés conviennent aux commerçants

Les blockchains publiques rendent chaque vente publique. Toute personne qui découvre votre adresse de paiement peut suivre votre chiffre d’affaires, vos jours les plus chargés et vos clients réguliers, et relier les achats d’un client au reste de l’historique de son portefeuille.

Les Zcash payments protégées chiffrent l’expéditeur, le destinataire et le montant. Les clients gardent leurs achats privés, et vos concurrents ne peuvent pas consulter vos revenus sur la chaîne.

## Ce dont vous avez besoin

- Un portefeuille compatible avec les Zcash protégées et les adresses unifiées. Consultez le [répertoire des portefeuilles](/wallets).
- Un moyen de présenter les informations de paiement : une procédure manuelle pour quelques commandes, ou un prestataire de paiement pour une boutique très fréquentée.
- Un moyen simple d’associer chaque paiement à une commande.

## Comment accepter des paiements

### Étape 1 : Choisir votre mode de paiement

Pour quelques commandes par semaine, un portefeuille suffit. Pour une boutique en ligne, utilisez un prestataire qui crée la facture et vérifie le paiement pour vous. Le plugin [BTCPay Server Zcash](/guides/btcpayserver-zcash-plugin) et les [prestataires de paiement](/payment-processors) répertoriés sur le wiki prennent tous en charge les paiements protégés.

### Étape 2 : Créer une adresse de réception protégée

Générez une adresse unifiée qui inclut un récepteur protégé, et gardez-la à l’écart des adresses transparentes. Si votre portefeuille peut créer une nouvelle adresse pour chaque commande, faites-le. Chaque commande aura alors sa propre adresse, et vous pourrez distinguer les paiements sans outils supplémentaires.

### Étape 3 : Présenter des instructions de paiement claires

Pour chaque commande, fournissez au client :

- L’adresse, sous forme de texte et de code QR
- Le montant exact en ZEC, en précisant la durée de validité du prix indiqué
- Une référence de commande, si vous souhaitez que le client ajoute un mémo

### Étape 4 : Associer les paiements aux commandes

Utilisez l’une de ces méthodes, par ordre de fiabilité :

- Une adresse distincte pour chaque commande
- Un montant unique pour chaque commande
- Un mémo contenant l’identifiant de la commande, par exemple Commande n° 4821

Les expéditeurs ne sont pas tenus d’ajouter un mémo : ne vous fiez donc pas uniquement aux mémos.

### Étape 5 : Confirmer le paiement

Surveillez votre portefeuille ou votre prestataire pour repérer le paiement protégé entrant et l’associer à la commande. Zcash produit un bloc environ toutes les 75 secondes. Déterminez le nombre de confirmations requis avant l’expédition et demandez-en davantage pour les commandes de valeur élevée.

### Étape 6 : Tenir votre comptabilité

Vous n’avez pas besoin de rendre votre registre public pour tenir vos comptes. Une clé pour lecture seule donne à un comptable accès aux paiements entrants sans lui permettre de dépenser vos fonds. Le [guide de tenue des registres](/zcash-use-cases/keeping-records-with-shielded-zec) explique comment procéder.

## Erreurs courantes à éviter

- **Accepter des paiements sur une adresse transparente.** Les montants et l’historique deviennent publics.
- **Publier des identifiants de transaction ou des preuves de paiement.** Une preuve partagée peut associer un client à un paiement précis.
- **Associer l’identité d’un client à des données on-chain.** Conservez les détails des commandes dans votre propre système, et non dans des publications publiques.
- **Se fier uniquement aux mémos.** Les clients peuvent les oublier : associez-les donc à des adresses ou à des montants propres à chaque commande.
- **Envoyer des revenus protégés vers des adresses transparentes.** Le montant est alors révélé lorsque les fonds sont transférés.

## Articles associés

- [Portefeuilles](/wallets)
- [Prestataires de paiement](/payment-processors)
- [Qui peut voir vos Zcash payment](/start-here/who-can-see-your-zcash-payment)

## Progression

**Étape 4 sur 8**

Vous pouvez maintenant gérer des paiements privés pour votre entreprise.

## Étape suivante

- [Gérer une trésorerie communautaire privée](/zcash-use-cases/private-community-treasury)
