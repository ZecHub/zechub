<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Processeurs Zcash Payment

Huit façons d’accepter ZEC en tant que commerçant, comparées côte à côte. Chacune a été vérifiée sur le site et dans l’API du fournisseur le **29 juillet 2026**. La prise en charge des cryptomonnaies axées sur la confidentialité évolue souvent ; vérifiez donc le site du fournisseur avant toute intégration.

## Lequel choisir

Pour une confidentialité et un contrôle maximaux, utilisez **BTCPay Server**, **CipherPay** auto-hébergé ou **Zcash Payment Service** si vous pouvez ajouter un peu de code à votre site. Tous trois sont protégés, open source et ne détiennent pas vos fonds.

Pour accepter des paiements en magasin plutôt qu’en ligne, utilisez **Flexa**.

Pour une passerelle hébergée où les paiements transparents sont acceptables, utilisez **NOWPayments**. **Plisio** a suspendu les paiements (voir l’avis daté dans sa section ci-dessous) ; ne le choisissez donc pas pour le moment.

Un point à garder à l’esprit : un processeur qui ne prend en charge que les paiements transparents publie chaque montant et chaque adresse de paiement sur la blockchain. Et avec tout processeur hébergé non dépositaire, vous transmettez votre clé pour lecture seule, ce qui permet à l’entreprise de voir vos paiements, même si elle ne peut pas les dépenser. L’auto-hébergement est le seul moyen d’éviter cela.

**Avertissement sur le service ZGo, 29 juillet 2026.** Le service dorsal ZGo sur api.zgo.cash a renvoyé une erreur HTTP 503 sur chaque point de terminaison pendant la vérification de cette page. Le projet n’est pas abandonné et son responsable était actif dans la communauté ce mois-ci, mais vérifiez que le service fonctionne avant de vous y fier.

## Comparaison des options

[[

### Comment lire les fiches

- **Garde des fonds** : cela indique si le prestataire détient votre ZEC. Sans garde des fonds signifie que celui-ci est versé dans un portefeuille que vous contrôlez.
- **Paiement protégé ZEC** : cela indique si vous pouvez recevoir des paiements dans le pool protégé. Transparent signifie uniquement que le montant et les adresses sont publics sur la blockchain.
- **Hébergement autonome** : cela indique si vous pouvez exécuter le logiciel vous-même, sans entreprise intermédiaire.
- **Frais du commerçant** : ils excluent les frais du réseau Zcash, que quelqu’un paie dans tous les cas.

Lorsqu’un fournisseur ne publie pas une information, la fiche indique « non précisé » ou « non documenté » au lieu de faire des suppositions. Cela ne signifie pas la même chose que « non ».

## [CipherPay](https://www.cipherpay.app)

*Acceptez Zcash en quelques minutes, sans dépositaire, sans données sur les acheteurs et sans intermédiaire.*

Vous fournissez à CipherPay une clé pour lecture seule, afin que les paiements arrivent directement dans votre propre portefeuille et que le service ne détienne jamais de fonds. Une nouvelle adresse est utilisée pour chaque facture.

Orchard uniquement. Il n’y a pas de prise en charge de Sapling ni des paiements transparents, même si le fichier README du dépôt mentionne Sapling.

Le coût est de 1 % par paiement, et il est entièrement gratuit si vous l’exécutez vous-même. Le projet est entièrement open source, sous forme de binaire Rust avec SQLite ou d’image Docker. Il n’y a pas de procédure KYC et les acheteurs n’ont pas besoin de compte.

Les intégrations couvrent Shopify, WooCommerce, une API REST, une page de paiement hébergée, des liens de paiement et des codes QR pour les paiements en personne.

Deux points à prendre en compte. Le service a été lancé en février 2026 et aucun audit de sécurité n’a été publié. De plus, avec l’offre hébergée, l’opérateur détient votre clé pour lecture seule et peut donc voir vos paiements. L’auto-hébergement évite cela. Les paiements protégés sont également définitifs ; pour effectuer un remboursement, l’acheteur doit donc vous fournir une adresse.

**Dernière vérification :** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server est un processeur de paiement en cryptomonnaie open source et auto-hébergé.*

C’est la meilleure option pour garder le contrôle de vos fonds. Son composant de portefeuille ne permet que la lecture et ne détient ni phrase de récupération ni clé secrète ; même si un serveur était compromis, il ne pourrait pas dépenser votre argent.

Les paiements protégés uniquement sont pris en charge, notamment via Sapling, Orchard et les adresses unifiées. Il n’y a pas de solution de repli transparente ; ne comptez donc pas dessus.

Pour l’installer, vous avez besoin de la branche feat/zec du fork btcpay-zcash Docker, ainsi que d’une clé pour lecture seule exportée depuis un portefeuille comme Zkool ou Zingo. Par défaut, le logiciel communique avec un lightwalletd distant ; vous pouvez aussi exécuter vous-même Zebra et lightwalletd.

Une limite à connaître : le module d’extension utilise un seul portefeuille Zcash pour tous les magasins d’une même instance. Ne l’exécutez donc pas sur un serveur partagé. La prise en charge de portefeuilles par magasin est en cours de développement.

Le logiciel lui-même est gratuit. Vous payez les frais de réseau Zcash et votre hébergement.

**Dernière vérification :** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processeur Zcash payment gratuit et auto-hébergé pour les commerçants en ligne, exécuté dans un conteneur Docker ou intégré comme bibliothèque Rust.*

Un processeur gratuit et open source (MIT), créé par Andrew Arnott, qui l’utilise déjà pour de vrais paiements dans sa propre application.

Il ne détient jamais qu’une clé de réception pour lecture seule (une UIVK). Il peut voir les paiements arriver, mais ne peut pas les dépenser ; même un serveur compromis ne peut donc pas déplacer vos fonds. La clé reste sur votre propre serveur, de sorte qu’aucune entreprise ne voit vos paiements non plus.

Chaque paiement utilise une nouvelle adresse unifiée avec les récepteurs Sapling et Orchard, sans récepteur transparent. Les paiements arrivent directement dans votre propre portefeuille.

Il n’y a pas de frais, pas de compte et pas de compteur d’utilisation. Vous payez les frais de réseau Zcash et votre hébergement.

Le service est uniquement auto-hébergé : un conteneur Docker ou une bibliothèque Rust intégrée dans une application que vous exécutez déjà. Il lit la chaîne depuis le serveur lightwalletd de votre choix ; vous n’avez donc pas besoin d’un nœud complet.

La configuration nécessite du code, pas un module d’extension. Au moment du paiement, votre site demande au service une adresse de paiement et un code QR ; le service prévient votre site de l’arrivée des fonds au moyen de webhooks signés. Un client npm est disponible pour les serveurs dorsaux JavaScript et TypeScript, ainsi qu’une [boutique de démonstration](https://github.com/nerdcash/zcash-payment-demo-store) open source dont vous pouvez reprendre le code. Il n’existe pas de module d’extension pour Shopify ou WooCommerce ; vous devez donc contrôler le code de votre site ou faire appel à un développeur qui le peut.

Points à prendre en compte. Le projet est récent : le dépôt a été créé en juin 2026, le client npm est à la version 0.1, aucune version n’a encore été publiée avec une étiquette et aucun audit de sécurité n’a été rendu public. Son API ne dispose pas de son propre système de connexion ; gardez-la donc sur un réseau privé et ne l’exposez jamais à Internet. Enfin, comme pour tout paiement protégé, un remboursement nécessite que l’acheteur vous fournisse une adresse.

**Dernière vérification :** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo est une plateforme de paiement électronique qui relie directement votre client à vous, sans intervention de tiers.*

Un terminal de caisse que vous exécutez dans un navigateur : un ordinateur portable, une tablette ou un téléphone fait alors office de caisse. Il existe également un module d’extension WooCommerce et une API REST. Le service a été créé par Vergara Technologies et financé par Zcash Community Grants, notamment lors de la migration de zcashd vers Zebra.

Les fonds passent directement du client à votre portefeuille, sans intermédiaire.

Les paiements protégés sont pris en charge, notamment via Sapling et Orchard au moyen des adresses unifiées, et le service suit la norme ZIP 321. Aucune source récente n’indique qu’il prend en charge les adresses transparentes ; cette page ne l’affirme donc plus.

Vous ne pouvez pas vraiment l’auto-héberger. ZGo exécute l’infrastructure Zcash pour vous et ne publie aucun guide de déploiement. Le code source est public sur le propre serveur Git du responsable, mais la copie GitLab que l’on trouve habituellement est un ancien miroir de 2022.

Le service n’est pas gratuit non plus. ZGo vend des sessions prépayées et une session Pro est nécessaire pour WooCommerce, mais la page des tarifs est actuellement inaccessible ; aucun montant n’est donc indiqué ici.

**Dernière vérification :** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa est un réseau de paiement qui permet aux clients de dépenser des actifs numériques, dont Zcash, dans des commerces, depuis un portefeuille dont ils gardent le contrôle.*

Flexa n’est pas une passerelle de paiement ; ce n’est donc pas un échange qui remplace les autres solutions présentées ici. Le client ouvre un portefeuille compatible avec Flexa, comme Zodl, affiche un code à usage unique et le magasin le scanne. Il n’y a ni facture ZEC ni module d’extension pour le commerce en ligne.

Le client garde ses propres cryptomonnaies jusqu’au moment du paiement. En tant que commerçant, vous ne recevez jamais ZEC. Flexa vous règle dans la devise de votre choix ; la partie crypto est donc prise en charge par cette entreprise.

L’annonce de Flexa décrit l’intégration Zcash comme un moyen de payer avec des ZEC protégés. Le type d’adresse auquel Flexa envoie les fonds n’est publié nulle part.

Les frais sont de 1 % par paiement, avec conversion et garde des fonds incluses sans coût supplémentaire.

Le service est disponible aux États-Unis et, depuis juillet 2026, dans 37 pays et territoires SEPA. Il n’est pas précisé si ZEC en particulier peut être dépensé en Europe.

**Dernière vérification :** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments est une passerelle de paiement en cryptomonnaie qui permet aux commerçants d’accepter facilement Zcash payments et les dons.*

Aucune prise en charge des paiements protégés. La documentation vous demande de définir une adresse transparente pour Zcash, et ZEC est la seule monnaie qu’elle mentionne spécifiquement à ce sujet. Chaque paiement reçu est public sur la blockchain.

Le service est non dépositaire par défaut. Sa FAQ indique qu’il ne stocke pas les fonds et ne détient jamais de clés privées. Un solde avec garde des fonds est proposé en option ; vérifiez donc les paramètres de votre compte si vous voulez en être certain.

Les frais s’élèvent à 0,5 % pour un paiement direct ou à 1 % pour les paiements multidevises, à taux fixe ou avec « frais payés par l’utilisateur », auxquels s’ajoutent les frais de réseau.

Le service est disponible dans le monde entier, sauf là où la loi l’interdit. Vous n’avez pas besoin d’effectuer une procédure KYC pour commencer à accepter des cryptomonnaies ; elle n’est requise que pour retirer des devises fiduciaires.

**Dernière vérification :** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio est une passerelle de paiement en cryptomonnaie qui a annoncé la prise en charge de Zcash. Le traitement des paiements est actuellement suspendu ; consultez l’avis daté ci-dessus.*

> **Paiements suspendus — vérifié le 12 novembre 2026.** La Plisio[page d’accueil](https://plisio.net/) indique que les paiements entrants et sortants sont temporairement suspendus pendant les travaux de rétablissement. Vérifiez auprès du fournisseur avant d’envoyer des fonds. La page consacrée à Zcash renvoie actuellement une erreur 404 ; cela ne prouve pas que ZEC ait été retiré de la liste. Les détails ci-dessous concernant les frais, la garde des fonds et les types d’adresses ont été vérifiés pour la dernière fois le 29 juillet 2026 et n’ont pas été vérifiés à nouveau.

Considérez le service comme dépositaire. Le contenu promotionnel de Plisio le présente comme non dépositaire, mais ses propres pages d’aide décrivent des soldes conservés sur la plateforme, un stockage à froid et un processus de retrait. L’affirmation selon laquelle le service serait non dépositaire n’a pas pu être confirmée.

Plisio ne précise jamais quels types d’adresses Zcash il utilise ; supposez donc qu’elles sont transparentes jusqu’à confirmation du contraire.

Le portefeuille est gratuit, la passerelle et l’API coûtent 0,5 %, et l’offre White Label coûte 1,5 %. White Label est une marque blanche de leur service hébergé, et non une solution auto-hébergée.

Vous n’avez pas besoin d’effectuer une procédure KYC pour recevoir des paiements, et aucune liste de pays faisant l’objet de restrictions n’est publiée.

**Dernière vérification :** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay est une plateforme de paiement en cryptomonnaie qui prend en charge Zcash payments.*

Binance rejette les ZEC envoyés depuis des adresses protégées. C’est la raison pour laquelle les adresses TEX ont été créées.

Le service est entièrement dépositaire. Les paiements sont transférés hors chaîne entre les portefeuilles Binance Pay, et vous devez disposer d’un compte Binance vérifié.

Les transferts de portefeuille à portefeuille sont gratuits, les versements aux commerçants coûtent 0,8 % dans la limite de 5 USD, et les commerçants du mini-programme paient 1 %.

Vérifiez la disponibilité du service là où vous vous trouvez avant de compter dessus. Binance Pay n’est pas proposé dans certains pays et secteurs d’activité, ZEC n’est plus disponible pour les utilisateurs en France, en Espagne, en Italie et en Pologne depuis 2023, et le service a été perturbé dans l’EEE en vertu de MiCA.

**Dernière vérification :** 2026-07-29

## N’accepte plus ZEC

Ces deux services figuraient auparavant sur cette page. La liste actuelle des devises de chaque fournisseur a été vérifiée le 29 juillet 2026 : Zcash n’apparaît plus sur aucune des deux.

**CoinPayments** ne mentionne pas ZEC dans sa liste de devises v2, sa liste historique ou son API des devises disponibles ; de plus, son article Zcash redirige désormais vers la page d’accueil.

**CoinGate** ne mentionne pas ZEC sur sa page des devises prises en charge ni dans son API publique. Aucun retrait de la liste n’a été annoncé ; sa raison et sa date sont donc inconnues.

Si l’un ou l’autre réintègre Zcash, ajoutez-le à nouveau avec une date de vérification récente.

## Garder cette page à jour

La prise en charge des cryptomonnaies axées sur la confidentialité évolue ; la fiabilité de cette page dépend donc de la date de sa dernière vérification. Lors de votre révision :

1. Vérifiez la liste de devises ou l’API du fournisseur. Les listes de tiers n’étaient plus à jour pour les deux processeurs retirés ci-dessus.
2. Vérifiez les types d’adresses Zcash pris en charge. « Prend en charge Zcash » signifie généralement que seules les adresses transparentes sont acceptées.
3. Mettez à jour la date de vérification dans le tableau et dans la section consacrée au fournisseur.
