<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Processeurs Zcash Payment

Huit façons d’accepter ZEC en tant que commerçant, comparées côte à côte. Chacune a été vérifiée sur le site et dans l’API du prestataire le **29 juillet 2026**. La prise en charge des cryptomonnaies axées sur la confidentialité évolue souvent ; vérifiez donc sur le site du prestataire avant toute intégration.

## Lequel choisir

Pour profiter du maximum de confidentialité et de contrôle, utilisez **BTCPay Server**, un **CipherPay** auto-hébergé ou **Zcash Payment Service** si vous pouvez ajouter un peu de code à votre site. Les trois prennent en charge les paiements protégés, sont open source et ne détiennent pas de fonds pour vous.

Pour accepter des paiements dans un magasin plutôt qu’en ligne, utilisez **Flexa**.

Pour une passerelle hébergée où les paiements transparents sont acceptables, utilisez **NOWPayments**. **Plisio** a suspendu les paiements (voir l’avis daté dans sa section ci-dessous), ne le choisissez donc pas pour le moment.

Une mise en garde à répéter : un processeur qui ne prend en charge que les paiements transparents publie chaque montant et chaque adresse de paiement sur la blockchain. Et avec tout processeur hébergé non dépositaire, vous transmettez votre clé pour lecture seule ; l’entreprise peut donc voir vos paiements, même si elle ne peut pas les dépenser. L’auto-hébergement est le seul moyen d’éviter cela.

**Avertissement concernant le service ZGo, 29 juillet 2026.** Le backend ZGo à api.zgo.cash renvoyait une erreur HTTP 503 sur tous les points de terminaison lors de la vérification de cette page. Le projet n’est pas abandonné et son responsable était actif dans la communauté ce mois-ci, mais vérifiez que le service fonctionne avant de vous y fier.

## Comparer les options

[[

### Comment lire les fiches

- **Garde des fonds** indique si le processeur détient votre ZEC. Non dépositaire signifie que les fonds vont vers un portefeuille que vous contrôlez.
- **ZEC protégé** indique si vous pouvez recevoir des paiements dans le pool protégé. « Transparent uniquement » signifie que le montant et les adresses sont publics sur la blockchain.
- **Auto-hébergement** indique si vous pouvez exécuter le logiciel vous-même, sans entreprise intermédiaire.
- **Frais du commerçant** excluent les frais de réseau Zcash, qui sont payés par quelqu’un dans tous les cas.

Lorsqu’un prestataire ne publie pas une information, la fiche indique « non précisé » ou « non documenté » au lieu de faire une supposition. Cela ne signifie pas la même chose que « aucun ».

## [CipherPay](https://www.cipherpay.app)

*Acceptez Zcash en quelques minutes, sans dépositaire, sans données sur les acheteurs et sans intermédiaire.*

Vous fournissez à CipherPay une clé pour lecture seule ; les paiements vont donc directement vers votre propre portefeuille et le service ne détient jamais de fonds. Une nouvelle adresse est utilisée pour chaque facture.

Orchard uniquement. Il n’y a pas de prise en charge de Sapling ni des paiements transparents, même si le fichier README du dépôt mentionne Sapling.

Le coût est de 1 % par paiement, et le service est entièrement gratuit si vous l’exécutez vous-même. Le tout est open source, sous forme de binaire Rust avec SQLite ou d’image Docker. Aucune vérification KYC n’est requise et les acheteurs n’ont pas besoin de compte.

Les intégrations comprennent Shopify, WooCommerce, une API REST, un paiement hébergé, des liens de paiement et des codes QR pour les paiements en personne.

Deux éléments à prendre en compte. Le service a été lancé en février 2026 et aucun audit de sécurité n’a été publié. De plus, pour l’offre hébergée, l’opérateur détient votre clé pour lecture seule et peut donc voir vos paiements. L’auto-hébergement élimine ce problème. Les paiements protégés sont également définitifs : pour obtenir un remboursement, l’acheteur doit vous fournir une adresse.

**Dernière vérification :** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server est un processeur de paiements en cryptomonnaie open source et auto-hébergé.*

C’est l’option qui offre le meilleur contrôle sur la garde des fonds. Son backend de portefeuille est en lecture seule et ne détient ni phrase de récupération ni clé secrète ; même si le serveur était compromis, il ne pourrait donc pas dépenser votre argent.

Paiements protégés uniquement, avec prise en charge de Sapling, Orchard et des adresses unifiées. Il n’y a pas de solution de repli transparente ; ne comptez donc pas dessus.

Pour l’installer, vous avez besoin du fork btcpay-zcash Docker sur la branche feat/zec, ainsi que d’une clé pour lecture seule exportée depuis un portefeuille tel que Zkool ou Zingo. Par défaut, le service communique avec un lightwalletd distant, mais vous pouvez aussi exécuter vous-même Zebra et lightwalletd.

Une limite à connaître : le plugin utilise un seul portefeuille Zcash pour tous les magasins d’une même instance. Ne l’exécutez donc pas sur un serveur partagé. La prise en charge de portefeuilles propres à chaque magasin est en cours de développement.

Le logiciel lui-même est gratuit. Vous payez les frais de réseau Zcash et les frais d’hébergement.

**Dernière vérification :** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processeur Zcash payment gratuit et auto-hébergé pour les commerçants en ligne, exécuté dans un conteneur Docker ou intégré sous forme de crate Rust.*

Un processeur gratuit et open source (MIT), conçu par Andrew Arnott, qui l’utilise déjà pour de vrais paiements dans sa propre application.

Il ne détient jamais qu’une clé entrante pour lecture seule (une UIVK). Il peut voir les paiements arriver, mais ne peut pas les dépenser ; même si le serveur était compromis, il ne pourrait donc pas transférer vos fonds. La clé reste sur votre propre serveur, ainsi aucune entreprise ne peut non plus voir vos paiements.

Chaque paiement utilise une nouvelle adresse unifiée avec les récepteurs Sapling et Orchard, sans récepteur transparent. Les paiements vont directement vers votre propre portefeuille.

Il n’y a ni frais, ni compte, ni compteur d’utilisation. Vous payez les frais de réseau Zcash et l’hébergement.

Le service est uniquement auto-hébergé : un conteneur Docker ou une crate Rust intégrée dans une application que vous exécutez déjà. Il lit la chaîne depuis le serveur lightwalletd de votre choix ; vous n’avez donc pas besoin d’un nœud complet.

La configuration nécessite du code, pas un plugin. Au paiement, votre site demande au service une adresse de paiement et un code QR ; le service avertit votre site de l’arrivée des fonds au moyen de webhooks signés. Un client npm est disponible pour les backends JavaScript et TypeScript, ainsi qu’une [boutique de démonstration](https://github.com/nerdcash/zcash-payment-demo-store) open source dont vous pouvez reprendre le modèle. Il n’existe pas de plugin Shopify ou WooCommerce ; vous devez donc contrôler le code de votre site ou faire appel à un développeur qui le contrôle.

Éléments à prendre en compte. Le projet est récent : le dépôt a été créé en juin 2026, le client npm est en version 0.1, aucune version balisée n’est encore disponible et aucun audit de sécurité n’a été publié. Son API ne dispose pas de son propre système de connexion ; gardez-la donc sur un réseau privé et ne l’exposez jamais à Internet. Enfin, comme pour tout paiement protégé, l’acheteur doit vous fournir une adresse pour obtenir un remboursement.

**Dernière vérification :** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo est une plateforme de paiement électronique qui relie directement votre clientèle à vous, sans tiers.*

Un terminal de caisse dans un navigateur : un ordinateur portable, une tablette ou un téléphone devient ainsi le terminal de paiement. Un plugin WooCommerce et une API REST sont également disponibles. La solution a été conçue par Vergara Technologies et financée par Zcash Community Grants, notamment pour la migration de zcashd vers Zebra.

Les fonds passent directement de la clientèle à votre portefeuille, sans intermédiaire.

Les paiements protégés prennent en charge Sapling et Orchard par l’intermédiaire des adresses unifiées, conformément à ZIP 321. Aucune source récente n’indique que les adresses transparentes sont prises en charge ; cette page ne l’affirme donc plus.

Vous ne pouvez pas vraiment l’auto-héberger. ZGo exploite l’infrastructure Zcash pour vous et ne publie aucun guide de déploiement. Le code source est public sur le propre serveur Git du responsable, mais la copie GitLab que l’on trouve généralement est un miroir de 2022 obsolète.

Le service n’est pas gratuit non plus. ZGo vend des sessions prépayées et nécessite une session Pro pour WooCommerce, mais la page des tarifs est actuellement inaccessible ; aucun montant n’est donc indiqué ici.

**Dernière vérification :** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa est un réseau de paiement qui permet à la clientèle de dépenser des actifs numériques, dont Zcash, dans des commerces, à partir d’un portefeuille dont elle garde le contrôle.*

Flexa n’est pas une passerelle de paiement ; ce n’est donc pas un échange pour remplacer les autres solutions de cette page. La clientèle ouvre un portefeuille compatible avec Flexa, tel que Zodl, présente un code à usage unique et le magasin le scanne. Il n’y a ni facture ZEC ni plugin de commerce en ligne.

La clientèle conserve ses propres jetons jusqu’au moment du paiement. En tant que commerçant, vous ne recevez jamais ZEC. Flexa effectue le règlement dans la devise de votre choix ; la gestion des cryptomonnaies lui revient donc.

L’annonce de Flexa décrit l’intégration Zcash comme permettant de payer avec des ZEC protégés. Le type d’adresse auquel Flexa envoie les fonds n’est publié nulle part.

Les frais s’élèvent à 1 % par paiement, conversion et garde comprises sans supplément.

Le service est disponible aux États-Unis et, depuis juillet 2026, dans 37 pays et territoires de la SEPA. Il n’est pas précisé si ZEC peut notamment être dépensé en Europe.

**Dernière vérification :** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments est une passerelle de paiement en cryptomonnaie qui permet aux commerçants d’accepter Zcash payments et des dons facilement.*

Aucune prise en charge des paiements protégés. La documentation indique de définir une adresse transparente pour Zcash ; ZEC est la seule cryptomonnaie mentionnée explicitement à cet égard. Chaque paiement reçu est public sur la blockchain.

Le service est non dépositaire par défaut. Sa FAQ indique qu’il ne stocke pas de fonds et ne détient jamais de clés privées. Il existe un solde de garde facultatif ; vérifiez donc les paramètres de votre compte si vous voulez en avoir la certitude.

Les frais sont de 0,5 % pour un paiement direct ou de 1 % pour les paiements multidevises, à taux fixe ou avec « frais payés par l’utilisateur », auxquels s’ajoutent les frais de réseau.

Le service est disponible dans le monde entier, sauf là où la loi l’interdit. Vous n’avez pas besoin de vérification KYC pour commencer à accepter des cryptomonnaies ; elle est uniquement requise pour retirer des monnaies fiduciaires.

**Dernière vérification :** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio est une passerelle de paiement en cryptomonnaie qui a annoncé la prise en charge de Zcash. Le traitement des paiements est actuellement suspendu ; consultez l’avis daté ci-dessus.*

> **Paiements suspendus — vérifié le 12 novembre 2026.** Plisio indique sur sa [page d’accueil](https://plisio.net/) que les paiements entrants et sortants sont temporairement suspendus pendant les travaux de rétablissement. Vérifiez auprès du prestataire avant d’envoyer des fonds. La page dédiée à Zcash renvoie actuellement une erreur 404 ; cela ne permet pas d’établir que ZEC a été retiré de la liste. Les informations ci-dessous sur les frais, la conservation des fonds et la prise en charge des adresses ont été vérifiées pour la dernière fois le 29 juillet 2026 et n’ont pas été vérifiées à nouveau.

Considérez le service comme dépositaire. Le contenu promotionnel de Plisio le présente comme non dépositaire, mais ses propres pages d’aide décrivent des soldes détenus sur la plateforme, un stockage à froid et une procédure de retrait. L’affirmation selon laquelle il serait non dépositaire n’a pas pu être confirmée.

Plisio ne précise jamais quels types d’adresses Zcash sont utilisés ; partez donc du principe qu’elles sont transparentes jusqu’à confirmation du contraire.

Le portefeuille est gratuit, la passerelle et l’API coûtent 0,5 %, et l’offre White Label coûte 1,5 %. White Label est une version personnalisée de leur service hébergé, et non une solution auto-hébergée.

Aucune vérification KYC n’est requise pour recevoir des paiements et aucune liste de pays soumis à des restrictions n’est publiée.

**Dernière vérification :** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay est une plateforme de paiement en cryptomonnaie qui prend en charge Zcash payments.*

Binance rejette ZEC envoyé depuis des adresses protégées. Ce rejet est la raison pour laquelle les adresses TEX ont été créées.

Le service est entièrement dépositaire. Les paiements sont transférés hors chaîne entre les portefeuilles Binance Pay et vous devez posséder un compte Binance vérifié.

Les transferts de portefeuille à portefeuille sont gratuits ; les versements aux commerçants coûtent 0,8 %, dans la limite de 5 USD, et les commerçants du Mini Program paient 1 %.

Vérifiez la disponibilité du service dans votre région avant de compter dessus. Binance Pay n’est pas proposé dans certains pays et secteurs, ZEC n’est plus disponible pour les utilisateurs en France, en Espagne, en Italie et en Pologne depuis 2023, et le service dans l’EEE a été perturbé par MiCA.

**Dernière vérification :** 2026-07-29

## N’accepte plus ZEC

Ces deux prestataires figuraient auparavant sur cette page. La liste des devises en vigueur publiée par chacun a été vérifiée le 29 juillet 2026 et Zcash ne figure plus dans aucune des deux.

**CoinPayments** ne mentionne ZEC ni dans sa liste de devises v2, ni dans sa liste historique, ni dans son API des devises en vigueur ; son article Zcash redirige désormais vers la page d’accueil.

**CoinGate** ne mentionne ZEC ni sur sa page des devises prises en charge ni dans son API publique. Aucun retrait de la liste n’a été annoncé ; la raison et la date sont donc inconnues.

Si l’un ou l’autre réintègre Zcash, ajoutez-le de nouveau avec une nouvelle date de vérification.

## Maintenir cette page à jour

La prise en charge des cryptomonnaies axées sur la confidentialité évolue ; la fiabilité de cette page dépend donc de la date de sa dernière vérification. Lorsque vous la révisez :

1. Consultez la liste des devises ou l’API du prestataire. Les listes de tiers étaient obsolètes pour les deux processeurs retirés ci-dessus.
2. Vérifiez quels types d’adresses Zcash sont pris en charge. « Prend en charge Zcash » signifie généralement que seules les adresses transparentes sont acceptées.
3. Mettez à jour la date de vérification dans le tableau et dans la section du prestataire concerné.
