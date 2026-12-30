# <img src="/content-images/icons8-lock-2f8e221321.svg" width="24" height="24" alt="lock icon"/> Se connecter avec Zcash

<span className="inline-flex items-center gap-[6px]"><span className="inline-block w-[12px] h-[12px] bg-green-500 rounded-full"></span>Intermédiaire - 7 min</span>

Connectez-vous en prouvant que vous contrôlez une adresse Zcash, plutôt qu'en utilisant un mot de passe. Comme les adresses protégées masquent les soldes et l'historique, prouver que vous en avez le contrôle ne dévoile pas vos finances. Deux méthodes sont utilisées aujourd'hui : signer un défi ou envoyer un paiement protégé avec un code dans le mémo. Cette approche en est encore à ses débuts, sans norme ratifiée, et les implémentations ne sont pas interopérables.

Ce guide s'adresse aux développeurs qui souhaitent proposer une connexion sans mot de passe et sans collecter de données personnelles, ainsi qu'aux utilisateurs qui préfèrent ne pas communiquer leur adresse e-mail à chaque site.

## <img src="/content-images/warning-error-svgrepo-com-b7ea8a50da.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="warning icon"/> Le problème

La plupart des options de connexion divulguent quelque chose :

- **Les mots de passe et les adresses e-mail** créent un compte lié à votre identité, et ces deux éléments finissent dans des fichiers issus de fuites de données
- **La connexion via un réseau social** indique au fournisseur d'identité tous les sites auxquels vous vous connectez et à quel moment
- **La connexion à un portefeuille sur des chaînes transparentes** est pire qu'il n'y paraît. Connecter un portefeuille peut révéler au site l'intégralité de votre solde et de votre historique de transactions, de façon permanente

Vous devez généralement choisir entre la commodité et la divulgation.

<br/>

## <img src="/content-images/celebration-spark-svgrepo-com-bc98dec7c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="spark icon"/> Pourquoi Zcash ?

Zcash dissocie *la preuve de contrôle* de *la divulgation des finances* :

- **Les adresses protégées** préservent la confidentialité des soldes et de l'historique des transactions. Prouver que vous en détenez une ne révèle donc rien sur ce que vous détenez
- **Les mémos chiffrés** peuvent contenir en privé un code de connexion à usage unique dans une transaction
- **Les clés pour lecture seule** permettent la divulgation sélective, afin qu'une application puisse obtenir un accès en lecture limité exactement aux données dont elle a besoin

<br/>

## <img src="/content-images/ladder-svgrepo-com-7232bf46ed.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="step icon"/> Fonctionnement

Deux approches ont émergé. Dans les deux cas, l'application conserve un identifiant stable qui vous est associé, sans mot de passe.

### Approche 1 : signer un défi

1. L'application génère un défi aléatoire à usage unique
2. Votre portefeuille signe ce défi avec la clé associée à votre adresse
3. L'application vérifie la signature et vous connecte

Rien n'est diffusé, donc il n'y a pas de frais et vous n'avez pas à attendre un bloc. La spécification concernée est [ZIP 304, Sapling Signatures d'adresse](https://zips.z.cash/zip-0304). Elle est encore à l'état de projet, et la prise en charge de la signature de messages varie donc selon les portefeuilles.

### Approche 2 : prouver votre contrôle avec un paiement protégé

1. L'application génère un code à usage unique et affiche une demande de paiement
2. Vous envoyez une petite transaction protégée avec ce code dans le mémo
3. L'application surveille l'arrivée du mémo, vérifie le code et vous connecte

Cette méthode fonctionne avec les portefeuilles qui prennent déjà en charge les mémos, ce qui est le cas de la plupart d'entre eux. En contrepartie, vous payez des frais de réseau et devez attendre la confirmation.

### Garder l'adresse privée

Une application n'a pas besoin d'enregistrer votre adresse pour vous reconnaître. Certaines implémentations la hachent avec une valeur propre à l'application, afin que chaque site voie un identifiant stable différent pour un même utilisateur. Cela empêche les sites de comparer leurs données pour relier vos comptes.

<br/>

## <img src="/content-images/icons8-toolbox-9bebbb1619.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="toolbox icon"/> Compromis

Il est utile de comprendre ces compromis avant d'adopter cette méthode ou de vous y fier.

| | Défi signé | Paiement protégé |
|---|---|---|
| Coût | Gratuit | Frais de réseau à chaque connexion |
| Rapidité | Instantanée | Attente de la confirmation |
| Prise en charge par les portefeuilles | Limitée, ZIP 304 est un projet | Large, les mémos suffisent |
| Laisse une trace sur une chaîne | Non | Oui, une transaction existe |

Limites communes :

- **Aucune récupération de compte par défaut.** Perdre la clé revient à perdre le compte, sauf si l'application prévoit une procédure de récupération
- **La réutilisation d'une adresse peut permettre de vous identifier.** Utiliser la même adresse sur de nombreux sites recrée le problème du suivi, d'où l'importance des identifiants propres à chaque application
- **Aucune norme ratifiée.** Chaque projet a son propre système, donc une connexion conçue pour l'un ne fonctionne pas avec les autres
- **Cela ne garantit pas l'anonymat à elle seule.** Cette méthode masque vos finances à l'application, mais celle-ci peut toujours établir votre profil à partir de vos activités une fois connecté

<br/>

## <img src="/content-images/icons8-cancel-7f786be3c1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="cancel icon"/> Erreurs courantes à éviter

- Réutiliser un code de défi. Chaque code doit être à usage unique et expirer rapidement, sans quoi un code intercepté peut être réutilisé
- Demander aux utilisateurs d'envoyer un montant important pour se connecter. Le paiement sert de preuve, le montant doit donc être négligeable
- Enregistrer l'adresse brute alors qu'un identifiant propre à l'application ferait tout aussi bien l'affaire
- Supposer que la signature de messages fonctionne partout. Vérifiez quels portefeuilles vos utilisateurs possèdent réellement
- Considérer qu'un mémo reste secret après coup. Il prouve que l'expéditeur a effectué une action, mais ce n'est pas un mot de passe

<br/>

## <img src="/content-images/checked-checkbox-svgrepo-com-7ea19022da.svg" width="28" height="28" className="inline-block align-middle mr-1 p-[2px]" alt="done icon"/> Projets qui explorent cette approche

Ces projets ont été conçus pour le parcours **Zcash Login** de [ZecHub Hackathon 3.0](https://zechub.wiki/hackathon). Ce sont des expérimentations plutôt que des produits finis, et elles montrent à quel point une même idée peut être mise en œuvre de différentes façons.

- **ZecAuth** - un protocole de connexion de portefeuille pour Zcash, dans l'esprit de ce que WalletConnect propose ailleurs. L'application affiche un code QR ou un lien `zecauth://` contenant un défi ainsi que les autorisations demandées, comme la connexion, les demandes de paiement ou l'accès en lecture. Aucune transaction, aucuns frais, aucune interaction avec la chaîne. Le code est accompagné d'une spécification écrite du protocole
- **ZShield** - transforme une adresse protégée en DID W3C et en identité OpenID Connect. Le navigateur génère une paire de clés, le serveur émet un nonce via une interface de type ZIP 304, le portefeuille le signe, puis le serveur renvoie un JWT. Comme le résultat est compatible avec OIDC, les applications existantes peuvent l'utiliser sans intégration sur mesure
- **ZecPass** - prouve la propriété au moyen d'un mémo signé et est conçu de sorte que l'application n'apprenne jamais l'adresse de l'utilisateur. Il dérive un hachage propre à l'application pour en faire un identifiant stable, limite les défis à un seul usage et à une durée déterminée, et fournit un bouton React prêt à l'emploi ainsi qu'une bibliothèque de vérification Node
- **Portal** - permet de se connecter en envoyant une transaction protégée contenant un code à usage unique dans le mémo, sur le réseau principal. Le même processus sert à débloquer du contenu payant et à envoyer ou recevoir de l'argent à partir d'un lien
- **ZcashMe** - utilise un paiement protégé comme preuve d'identité et se concentre sur le passage de l'ordinateur de bureau au mobile, afin que la connexion sur un ordinateur portable ne nécessite pas d'extension de navigateur
- **ZBooks** - un outil de comptabilité et de versement qui considère la connexion avec Zcash comme un mécanisme d'authentification réutilisable plutôt que comme le produit lui-même, et qui lit les données de trésorerie via une Full Viewing Key unifiée

<br/>

## <img src="/content-images/chain-for-links-svgrepo-com-117ee0dec1.svg" width="24" height="24" className="inline-block align-middle mr-1 p-[2px]" alt="chain-links icon"/> Pages connexes

- [Mémos](/using-zcash/memos) - fonctionnement des mémos chiffrés et contenu d'un code de connexion
- [Clés pour lecture seule](/zcash-tech/viewing-keys) - accorder un accès en lecture sans céder le pouvoir de dépenser
- [Tenir des registres avec des ZEC](/zcash-use-cases/keeping-records-with-shielded-zec) protégées - la même idée de divulgation sélective, appliquée à la comptabilité
- [Envoyer de l'argent sans révéler son identité](/zcash-use-cases/send-money-without-linking-identity) - pourquoi la réutilisation d'une adresse nuit à la confidentialité

<br/>
