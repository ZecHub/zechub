# Gérer une trésorerie communautaire privée avec Zcash

<span>Intermédiaire - 7 min</span>

Détenez et dépensez des fonds communs sans publier votre solde, votre historique de dépenses ni l’identité des membres de votre équipe. Ce guide s’adresse aux DAO, aux programmes de subventions, aux équipes de logiciels libres et aux autres groupes qui gèrent des fonds ensemble.

## Pourquoi une trésorerie publique représente un risque

Sur une blockchain transparente, tout le monde peut consulter le solde d’une trésorerie, chacun de ses paiements et souvent l’identité des personnes qui la gèrent. Cela expose les fonds à des attaques ciblées, exerce une pression sur des décisions qui devraient être prises en interne et révèle votre stratégie à toute personne qui vous observe.

Une trésorerie protégée garde le solde, les paiements et les contreparties privés, tout en permettant aux membres de demander des comptes au groupe à l’aide des documents que vous choisissez de partager.

## Ce dont vous avez besoin

- Un portefeuille prenant en charge les Zcash, idéalement avec une signature à seuil ou multisignature, afin qu’aucune personne ne contrôle seule les fonds. Consultez le [répertoire des portefeuilles](/wallets).
- Des règles internes claires définissant qui peut demander, approuver et envoyer des paiements.
- Un espace partagé pour conserver les documents de la trésorerie, comme un tableur tenu par le groupe.

## Comment procéder

### Étape 1 : Décidez qui contrôle les fonds

Confier l’unique clé à une seule personne crée un point de défaillance unique, en cas de perte ou de pression. Pour des fonds communs, privilégiez un portefeuille qui permet à plusieurs personnes d’approuver un paiement, par exemple un portefeuille prenant en charge les signatures multiples FROST. Si vous commencez avec une seule personne responsable de la trésorerie, consignez-le et prévoyez de passer à un contrôle partagé.

### Étape 2 : Créez l’adresse de la trésorerie

Créez un portefeuille dédié et générez une adresse unifiée avec un récepteur protégé. Conservez la phrase de récupération hors ligne et veillez à ce qu’au moins 2 membres de confiance sachent où elle se trouve.

### Étape 3 : Définissez les rôles

Répartissez les responsabilités :

- **Responsable de la trésorerie :** contrôle les fonds et envoie les paiements approuvés
- **Contributeurs :** demandent des dépenses
- **Réviseurs :** approuvent les demandes au sein du groupe

Associez ces rôles à des pseudonymes ou à des noms internes, et non à des identités publiques.

### Étape 4 : Recevez des fonds en privé

Publiez l’adresse protégée et demandez aux contributeurs d’envoyer les fonds depuis des portefeuilles protégés. Un contributeur qui envoie des fonds depuis une adresse transparente révèle sa propre partie du paiement.

### Étape 5 : Consignez chaque mouvement en interne

Utilisez ensemble les mémos et un registre hors chaîne. Un mémo tel que « Subvention no 12 – paiement au développeur » associe chaque paiement à une décision. Rapprochez le portefeuille de votre registre chaque mois.

### Étape 6 : Effectuez des paiements en privé

Après l’approbation d’un paiement, envoyez-le depuis le solde protégé à l’adresse protégée du destinataire. N’annoncez pas les montants ni l’identité des destinataires sur les canaux publics.

### Étape 7 : Faites un rapport aux membres sans révéler la trésorerie

Partagez régulièrement des récapitulatifs des revenus et des dépenses. Si des membres ou des auditeurs doivent vérifier les chiffres, fournissez-leur une [clé pour lecture seule](/zcash-tech/viewing-keys), qui leur permet de consulter l’activité, mais pas de dépenser les fonds.

## Erreurs courantes à éviter

- **Utiliser une adresse transparente pour la trésorerie.** Le solde et l’historique deviennent publics.
- **Publier le solde ou l’adresse à côté du nom d’un membre de l’équipe.** Cela associe la trésorerie à des personnes.
- **Confier l’unique clé à une seule personne.** Une perte, une pression ou un différend peut bloquer les fonds.
- **Négliger le registre interne.** Privé ne signifie pas non suivi.

## Articles connexes

- [Qui peut voir votre Zcash payment](/start-here/who-can-see-your-zcash-payment)
- [Envoyer de l’argent sans révéler son identité](/zcash-use-cases/send-money-without-linking-identity)
- [Tenir des registres avec des ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) protégés

## Progression

**Étape 5 sur 8**

Vous savez comment gérer des fonds communs en privé.

## Étape suivante

- [Accepter des dons privés en tant qu’organisme sans but lucratif américain](/zcash-use-cases/accept-private-donations-as-a-us-nonprofit)
