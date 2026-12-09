# Envoyer de l’argent sans relier votre identité

<span>Intermédiaire - 7 min</span>

Envoyez ZEC sans laisser de trace publique reliant le paiement à votre identité. Sur la plupart des blockchains, un paiement révèle votre portefeuille, votre historique et les personnes avec lesquelles vous effectuez des transactions, ce qui crée un graphe financier traçable. Les Zcash payments protégées rompent ce lien. Ce guide s’adresse à toute personne qui effectue des paiements sensibles, notamment aux personnes exposées à des risques de surveillance.

## Pourquoi les paiements protégés rompent le lien

Un paiement transparent rend publics l’expéditeur, le destinataire et le montant, ce qui permet à n’importe qui de suivre votre adresse d’un paiement à l’autre. Un paiement protégé dissimule ces trois éléments, et un observateur de la chaîne ne peut pas le relier à vos autres activités.

La confidentialité sur la chaîne dépend toujours de votre comportement. Le moment choisi, la réutilisation d’adresses et les publications publiques peuvent permettre de vous identifier, même lorsque le paiement lui-même est caché.

## Ce dont vous avez besoin

- Un portefeuille prenant en charge les transactions protégées et les adresses unifiées. Consultez le [répertoire des portefeuilles](/wallets).
- L’adresse unifiée du destinataire, idéalement une adresse dotée d’un récepteur protégé.

## Comment envoyer

### Étape 1 : Vérifiez où se trouvent vos fonds

Ouvrez votre portefeuille et consultez vos soldes. Si votre ZEC se trouve sur une adresse transparente, protégez-le d’abord. Le transfert de fonds vers le pool protégé est visible du côté transparent : faites-le donc en une seule fois et en une seule transaction, et non selon un schéma que d’autres pourraient reconnaître.

### Étape 2 : Envoyez des fonds d’une adresse protégée à une autre

Envoyez les fonds depuis votre solde protégé vers l’adresse protégée du destinataire. Aucune information sur le paiement n’est publique. Si le destinataire ne vous donne qu’une adresse transparente, le montant et cette adresse seront publics : demandez-lui donc une adresse protégée. Si votre ZEC est réparti entre plusieurs pools et que le paiement doit passer de l’un à l’autre, le montant peut également devenir public, comme l’explique [le sas comptable](/zcash-tech/the-turnstile).

### Étape 3 : Ne reliez pas votre identité au paiement

- N’annoncez pas et ne confirmez pas de paiements publiquement.
- Ne réutilisez pas une même adresse auprès de personnes différentes ou dans des contextes différents.
- Ne reliez pas vos adresses à votre nom ou à vos comptes.

### Étape 4 : Faites attention au moment choisi et aux habitudes

Les observateurs peuvent tirer des informations des métadonnées, même lorsque les montants sont cachés. Évitez d’envoyer des fonds juste après en avoir reçu une grande quantité, ainsi que les horaires réguliers ou les montants ronds qui pourraient vous rendre reconnaissable.

### Étape 5 : Tenez compte de la couche réseau

La chaîne ne révèle pas votre adresse IP, mais la connexion de votre portefeuille au serveur peut le faire. Si cela vous préoccupe, connectez-vous via Tor ou un VPN de confiance, et n’oubliez pas qu’un exchange sait ce que vous déposez et retirez.

## Erreurs courantes à éviter

- **Envoyer des fonds depuis une adresse transparente.** L’expéditeur, le destinataire et le montant deviennent publics.
- **Réutiliser des adresses auprès de différentes personnes.** Cela relie entre elles des relations distinctes.
- **Confirmer des paiements publiquement.** Une seule publication peut vous relier à une transaction.
- **Ignorer les métadonnées.** Le moment choisi, la fréquence et les montants peuvent permettre de vous identifier.

## Articles associés

- [Ce qu’un explorateur de blocs peut voir](/zcash-tech/what-a-block-explorer-can-see)
- [Le sas comptable](/zcash-tech/the-turnstile)
- [Recevoir des dons en toute confidentialité](/zcash-use-cases/receive-donations-privately)

## Progression

**Étape 2 sur 8**

Vous pouvez maintenant envoyer des fonds en toute confidentialité sans révéler votre identité.

## Étape suivante

- [Configurer la confidentialité pour les travailleurs indépendants](/zcash-use-cases/freelance-privacy-setup)
