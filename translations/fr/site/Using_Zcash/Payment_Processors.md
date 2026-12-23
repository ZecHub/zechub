<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Payment processeurs

Les façons d’accepter ZEC en tant que commerçant, comparées côte à côte. Chaque entrée a été vérifiée sur le site et l’API du fournisseur le **29 juillet 2026**, à l’exception de Zcash Payment Service, ajouté le **1er novembre 2026**, et de PetraPay, ajouté le **9 décembre 2026**.

La prise en charge des actifs axés sur la confidentialité change souvent. Chaque ligne comporte donc sa propre date de vérification. Si vous lisez cette page plusieurs mois plus tard, consultez le site du fournisseur avant d’intégrer son service.

<div class="processor-table">

| Processeur | Garde des fonds | ZEC protégés | Hébergement autonome | Frais commerçant | Régions / KYC | Vérifié |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Non dépositaire | Oui, Orchard via les adresses unifiées | Oui, code source ouvert | 1 % par paiement, gratuit en hébergement autonome | Pas de KYC, régions non précisées | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Non dépositaire, clé pour lecture seule uniquement | Oui, protégés uniquement (Sapling, Orchard, UA) | Oui, code source ouvert | Aucun, vous payez uniquement les frais réseau | Mondial, pas de KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Non dépositaire, clé pour lecture seule entrante uniquement | Oui, protégés uniquement (Sapling et Orchard) | Oui, hébergement autonome uniquement, code source ouvert | Aucun, vous payez uniquement les frais réseau | Pas de compte, pas de KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Non dépositaire | Oui, Orchard uniquement, nouvelle adresse pour chaque paiement | Oui, code source ouvert (MIT) | Aucun frais commerçant, le devis du client inclut les frais d’échange | Pas de compte, pas de KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Non dépositaire | Oui, Sapling et Orchard | Non, service hébergé | Session prépayée, prix non publié | KYC non précisé, régions non précisées | 2026-07-29 |
| [Flexa](https://flexa.co/) | Le client garde ses fonds, le commerçant reçoit un règlement en monnaie fiduciaire | Le client dépense depuis une adresse protégée, côté réception non documenté | Non | 1 % par paiement | États-Unis et 37 pays SEPA, ZEC dans l’UE non confirmé | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Non dépositaire par défaut | Non, adresse transparente uniquement | Non | 0,5 %, ou 1 % avec conversion | Mondial sauf là où la loi l’interdit, pas de KYC pour commencer | 2026-07-29 |
| Plisio — paiements suspendus, site inaccessible | Dépositaire, malgré le discours commercial | Non documenté | Non | 0,5 % via l’API, 1,5 % en marque blanche | Pas de KYC pour recevoir | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Dépositaire, hors chaîne | Non, dépôts protégés refusés | Non | Gratuit de portefeuille à portefeuille, 0,8 % sur les retraits | Restrictions géographiques, ZEC retiré pour la FR, l’ES, l’IT et la PL | 2026-07-29 |

</div>

### Signification des colonnes

**Garde des fonds** indique si le processeur détient vos ZEC. Non dépositaire signifie qu’ils vont vers un portefeuille que vous contrôlez.

**ZEC protégés** indique si vous pouvez recevoir des paiements dans le pool protégé. « Transparent uniquement » signifie que le montant et les adresses sont publics sur la blockchain.

**Hébergement autonome** indique si vous pouvez exécuter le logiciel vous-même, sans entreprise intermédiaire.

**Frais commerçant** n’inclut pas les frais réseau de Zcash, qui sont payés par quelqu’un dans tous les cas.

Quand un fournisseur ne publie pas une information, l’entrée indique « non précisé » ou « non documenté » plutôt que de faire une supposition. Cela ne signifie pas « aucun ».

### Lequel choisir

Pour bénéficier d’un maximum de confidentialité et de contrôle, utilisez **BTCPay Server**, un **CipherPay** hébergé par vos soins, ou **Zcash Payment Service** si vous pouvez ajouter un peu de code à votre site. Tous trois prennent en charge les paiements protégés, sont en code source ouvert et ne détiennent aucun fonds pour vous.

Pour accepter des paiements en magasin plutôt qu’en ligne, utilisez **Flexa**.

Pour une passerelle hébergée qui accepte les paiements transparents, utilisez **NOWPayments**. **Plisio** a suspendu les paiements et son site ne répond plus (voir l’avis daté dans son entrée ci-dessous) ; ne le choisissez donc pas.

Un point à rappeler : un processeur qui n’accepte que les paiements transparents publie chaque montant et chaque adresse de paiement sur la blockchain. Et avec tout processeur non dépositaire hébergé, vous lui confiez votre clé pour lecture seule, ce qui permet à l’entreprise de voir vos paiements sans pouvoir les dépenser. L’hébergement autonome est le seul moyen d’éviter cela.

<div class="processor-note">

**Avertissement sur le service ZGo, 29 juillet 2026.** Le backend ZGo à api.zgo.cash a renvoyé une erreur HTTP 503 sur chaque point de terminaison pendant la vérification de cette page. Le projet n’est pas abandonné et son responsable était actif dans la communauté ce mois-ci, mais vérifiez que le service fonctionne avant de vous y fier.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="logo CipherPay" class="processor-logo" />
- **Type de prise en charge** : Protégé (Orchard, via les adresses unifiées)
- **Description** : Acceptez Zcash en quelques minutes, sans dépositaire, sans données sur les acheteurs et sans intermédiaire.
- **URL** : [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="logo CipherPay" width="200" hidden />

Vous confiez à CipherPay une clé pour lecture seule, de sorte que les paiements vont directement dans votre propre portefeuille et que le service ne détient jamais de fonds. Une nouvelle adresse est utilisée pour chaque facture.

Orchard uniquement. Il n’y a pas de prise en charge de Sapling ni des adresses transparentes, même si le fichier README du dépôt mentionne Sapling.

Le coût est de 1 % par paiement, et rien si vous l’exécutez vous-même. Le tout est en code source ouvert, sous forme de binaire Rust avec SQLite ou d’image Docker. Aucun KYC n’est requis et les acheteurs n’ont pas besoin de compte.

Les intégrations comprennent Shopify, WooCommerce, une API REST, un paiement hébergé, des liens de paiement et des QR codes pour les paiements en personne.

Deux points à prendre en compte. Le service a été lancé en février 2026 et aucun audit de sécurité n’a été publié. De plus, dans l’offre hébergée, l’opérateur détient votre clé pour lecture seule et peut donc voir vos paiements. L’hébergement autonome élimine ce risque. Les paiements protégés sont aussi définitifs : pour obtenir un remboursement, l’acheteur doit vous fournir une adresse.

**Dernière vérification :** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="logo BTCPay Server" class="processor-logo" />
- **Type de prise en charge** : Protégé uniquement (Sapling, Orchard, adresse unifiée)
- **Description** : BTCPay Server est un processeur de paiement en cryptomonnaie à code source ouvert et à héberger soi-même.
- **URL** : [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="logo BTCPay Server" width="200" hidden />

C’est l’option la plus sûre concernant la garde des fonds. Son backend de portefeuille est en lecture seule et ne détient ni phrase de récupération ni clé secrète. Même si le serveur est compromis, il ne peut donc pas dépenser votre argent.

Les paiements protégés sont les seuls pris en charge : Sapling, Orchard et adresses unifiées. Il n’existe pas de solution de repli transparente ; ne comptez donc pas dessus.

Pour l’installer, vous avez besoin de la branche feat/zec du fork btcpay-zcash Docker, ainsi que d’une clé pour lecture seule exportée depuis un portefeuille comme Zkool ou Zingo. Par défaut, il communique avec un lightwalletd distant. Vous pouvez aussi exécuter vous-même Zebra et lightwalletd.

Une limite à connaître : le module utilise un seul portefeuille Zcash pour tous les magasins d’une même instance. Ne l’exécutez donc pas sur un serveur partagé. La prise en charge de portefeuilles distincts pour chaque magasin est en cours de développement.

Le logiciel lui-même est gratuit. Vous payez les frais réseau de Zcash et les coûts d’hébergement.

**Dernière vérification :** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Type de prise en charge** : Protégé uniquement (Sapling et Orchard)
- **Description** : Un processeur Zcash payment gratuit à héberger soi-même pour les commerçants en ligne, exécuté dans un conteneur Docker ou intégré comme crate Rust.
- **URL** : [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

Un processeur gratuit à code source ouvert (MIT), créé par Andrew Arnott, qui l’utilise déjà pour de vrais paiements dans sa propre application.

Il ne détient jamais qu’une clé pour lecture seule entrante (une UIVK). Il peut voir les paiements arriver, mais pas les dépenser. Même si le serveur est compromis, vos fonds ne peuvent donc pas être déplacés. La clé reste sur votre propre serveur, si bien qu’aucune entreprise ne voit vos paiements.

Chaque paiement utilise une nouvelle adresse unifiée avec des récepteurs Sapling et Orchard, sans récepteur transparent. Les paiements vont directement dans votre propre portefeuille.

Il n’y a ni frais, ni compte, ni compteur d’utilisation. Vous payez les frais réseau de Zcash et votre hébergement.

L’hébergement autonome est la seule option : un conteneur Docker ou une crate Rust intégrée à une application que vous exécutez déjà. Le service lit la chaîne auprès d’un serveur lightwalletd de votre choix ; vous n’avez donc pas besoin d’un nœud complet.

La configuration nécessite du code, pas un module. Au paiement, votre site demande au service une adresse et un QR code, puis le service informe votre site de l’arrivée des fonds au moyen de webhooks signés. Il existe un client npm pour les backends JavaScript et TypeScript, ainsi qu’une [boutique de démonstration](https://github.com/nerdcash/zcash-payment-demo-store) à code source ouvert dont vous pouvez vous inspirer. Il n’existe aucun module Shopify ni WooCommerce ; vous devez donc maîtriser le code de votre site ou faire appel à un développeur qui le maîtrise.

Points à prendre en compte. Le projet est récent : le dépôt a été créé en juin 2026, le client npm est en version 0.1, aucune version balisée n’a encore été publiée et aucun audit de sécurité n’est disponible. Son API ne comporte pas de connexion propre ; gardez-la sur un réseau privé et ne l’exposez jamais à Internet. Enfin, comme pour tout paiement protégé, un remboursement nécessite que l’acheteur vous fournisse une adresse.

**Dernière vérification :** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Type de prise en charge** : Protégé uniquement (Orchard)
- **Description** : Une passerelle de paiement non dépositaire permettant aux clients de payer avec plus de 190 jetons et au commerçant de recevoir des ZEC protégés.
- **URL** : [PetraPay](https://www.petrapay.xyz)

Les clients paient avec USDC, ETH, SOL, BTC ou un autre jeton, et un échange via NEAR Intents envoie des ZEC protégés vers votre propre portefeuille. Ils peuvent aussi payer directement en ZEC protégés avec un QR ZIP-321. PetraPay affirme ne jamais détenir de fonds ni de clés ; sa documentation et son code à source ouverte (MIT) le confirment.

Vous lui fournissez un pool d’adresses unifiées de votre portefeuille, et chaque facture ou paiement utilise une nouvelle adresse. Le service ne demande jamais de clé pour lecture seule. Il n’accepte que les adresses dotées d’un récepteur Orchard et rejette celles avec uniquement Sapling ou un récepteur transparent.

Vous pouvez vendre au moyen de factures, de liens de paiement réutilisables, d’un paiement hébergé, d’un bouton npm « Payer avec PetraPay », d’une API REST avec webhooks signés ou d’une application de point de vente Android avec impression de reçus. Les comptes reposent sur des clés dérivées d’une phrase de 12 mots conservée dans le navigateur : aucune adresse e-mail, aucun mot de passe ni KYC ne sont nécessaires. Vous pouvez aussi exécuter votre propre instance.

Le commerçant reçoit le montant exact du paiement. Les frais d’échange et de réseau sont inclus dans le devis présenté au client ; une instance hébergée peut ajouter des frais de plateforme, également affichés dans ce devis.

Points à prendre en compte. Le projet est récent : le dépôt a été créé en septembre 2026 et le paquet npm est en version 0.1.0. La partie échange est publique sur la chaîne du payeur et sur l’explorateur NEAR Intents, mais le destinataire protégé à usage unique empêche que vos paiements soient reliés entre eux. Le fichier README indique que le règlement de Orchard a été vérifié à l’aide de devis en temps réel, mais pas encore au moyen d’un paiement de bout en bout financé. Aucun audit de sécurité n’a été publié. Enfin, comme pour tout paiement protégé, un remboursement nécessite que l’acheteur vous fournisse une adresse.

**Dernière vérification :** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="logo ZGo" class="processor-logo" />
- **Type de prise en charge** : Protégé (Sapling et Orchard)
- **Description** : ZGo est une plateforme de paiement électronique qui permet à vos clients de vous payer directement, sans tiers.
- **URL** : [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="logo ZGo" width="200" hidden />

Une caisse accessible dans un navigateur, qui transforme un ordinateur portable, une tablette ou un téléphone en terminal de paiement. Il existe également un module WooCommerce et une API REST. Le service a été créé par Vergara Technologies et financé par Zcash Community Grants, notamment pour passer de zcashd à Zebra.

Les fonds passent directement du client à votre portefeuille, sans intermédiaire.

Les paiements protégés incluent Sapling et Orchard via les adresses unifiées, et le service respecte ZIP 321. Aucune source actuelle n’indique qu’il gère les adresses transparentes ; cette page ne l’affirme donc plus.

Vous ne pouvez pas vraiment l’héberger vous-même. ZGo gère l’infrastructure Zcash pour vous et ne publie aucun guide de déploiement. Le code source est public sur le serveur Git du responsable, mais la copie GitLab que l’on trouve habituellement est un miroir obsolète de 2022.

Le service n’est pas gratuit non plus. ZGo vend des sessions prépayées et nécessite une session Pro pour WooCommerce, mais la page des tarifs est actuellement inaccessible ; aucun tarif n’est donc indiqué ici.

**Dernière vérification :** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="logo Flexa" class="processor-logo" />
- **Type de prise en charge** : Le client dépense depuis une adresse protégée, côté réception non documenté
- **Description** : Flexa est un réseau de paiement qui permet aux clients de dépenser des actifs numériques, dont Zcash, dans des commerces avec un portefeuille en auto-garde.
- **URL** : [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="logo Flexa" width="200" hidden />

Flexa n’est pas une passerelle de paiement ; il ne remplace donc pas les autres services présentés ici. Le client ouvre un portefeuille compatible avec Flexa, comme Zodl, affiche un code à usage unique et le magasin le scanne. Il n’y a pas de facture ZEC ni de module de commerce en ligne.

Le client garde ses propres pièces jusqu’au moment du paiement. En tant que commerçant, vous ne recevez jamais ZEC. Flexa vous verse le règlement dans la devise de votre choix et prend donc en charge la partie crypto.

L’annonce de Flexa décrit l’intégration de Zcash comme permettant de payer en ZEC protégés. Le type d’adresse auquel Flexa verse les fonds n’est publié nulle part.

Les frais sont de 1 % par paiement, conversion et garde des fonds comprises sans supplément.

Le service fonctionne aux États-Unis et, depuis juillet 2026, dans 37 pays et territoires SEPA. Il n’est pas précisé si ZEC peut notamment être dépensé en Europe.

**Dernière vérification :** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="logo NOWPayments" class="processor-logo processor-logo-wide" />
- **Type de prise en charge** : Transparent uniquement
- **Description** : NOWPayments est une passerelle de paiement en cryptomonnaie qui permet aux commerçants d’accepter facilement Zcash payments et les dons.
- **URL** : [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="logo NOWPayments" width="200" hidden />

Aucune prise en charge des paiements protégés. La documentation recommande de configurer une adresse transparente pour Zcash, et ZEC est la seule pièce qu’elle mentionne à cet égard. Chaque paiement que vous recevez est public sur la blockchain.

Non dépositaire par défaut. La FAQ précise que le service ne conserve pas les fonds et ne détient jamais les clés privées. Un solde avec garde des fonds est proposé en option ; vérifiez donc les paramètres de votre compte pour en avoir la certitude.

Les frais sont de 0,5 % pour un paiement direct ou de 1 % pour les paiements multidevises, à taux fixe ou avec frais payés par l’utilisateur, auxquels s’ajoutent les frais réseau.

Disponible dans le monde entier, sauf là où la loi l’interdit. Aucun KYC n’est nécessaire pour commencer à accepter des cryptomonnaies ; il n’est requis que pour retirer de la monnaie fiduciaire.

**Dernière vérification :** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="logo Plisio" class="processor-logo processor-logo-wide" />

> **Site inaccessible — vérifié le 16 décembre 2026.** plisio.net ne se résout plus dans le DNS ; les liens vers ce site ont donc été supprimés de cette page. Lors de la dernière vérification, le 12 novembre 2026, sa page d’accueil indiquait que les paiements entrants et sortants étaient temporairement suspendus pendant des travaux de rétablissement. N’envoyez pas de fonds à Plisio tant que le fournisseur n’est pas de nouveau accessible et n’a pas confirmé la reprise des paiements. Les informations ci-dessous sur les frais, la garde des fonds et les types d’adresses pris en charge ont été vérifiées pour la dernière fois le 29 juillet 2026 et n’ont pas été revérifiées.

- **Type de prise en charge** : Transparent (non documenté)
- **Description** : Plisio est une passerelle de paiement en cryptomonnaie qui a indiqué prendre en charge Zcash. Le traitement des paiements a été suspendu et le site est actuellement inaccessible ; consultez l’avis daté ci-dessus.
- **URL** : plisio.net (actuellement inaccessible)
<img src="/content-images/plisio-wordmark.png" alt="logo Plisio" width="200" hidden />

Considérez-le comme un service dépositaire. Le discours commercial de Plisio le présente comme non dépositaire, mais ses propres pages d’aide décrivent des soldes détenus sur la plateforme, un stockage à froid et une procédure de retrait. L’affirmation selon laquelle le service serait non dépositaire n’a pas pu être confirmée.

Plisio ne précise jamais quels types d’adresses Zcash il utilise ; partez donc du principe qu’elles sont transparentes jusqu’à confirmation du contraire.

Le portefeuille est gratuit, la passerelle et l’API coûtent 0,5 %, et l’offre en marque blanche coûte 1,5 %. L’offre en marque blanche est une version renommée de leur service hébergé, et non un hébergement autonome.

Aucun KYC n’est nécessaire pour recevoir des paiements et aucune liste de pays soumis à des restrictions n’est publiée.

**Dernière vérification :** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="logo Pay Binance" class="processor-logo" />
- **Type de prise en charge** : Transparent uniquement, dépôts protégés refusés
- **Description** : Binance Pay est une plateforme de paiement en cryptomonnaie qui prend en charge Zcash payments.
- **URL** : [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="logo Pay Binance" width="200" hidden />

Binance refuse les ZEC envoyés depuis des adresses protégées. C’est la raison pour laquelle les adresses TEX ont été créées.

Le service est entièrement dépositaire. Les paiements circulent hors chaîne entre les portefeuilles Binance Pay, et vous devez disposer d’un compte Binance vérifié.

Les transferts de portefeuille à portefeuille sont gratuits. Les paiements aux commerçants coûtent 0,8 %, avec un plafond de 5 USD, et les commerçants qui utilisent les mini-programmes paient 1 %.

Vérifiez la disponibilité dans votre région avant de compter sur ce service. Binance Pay n’est pas proposé dans certains pays et secteurs d’activité, ZEC a été retiré pour les utilisateurs en France, en Espagne, en Italie et en Pologne depuis 2023, et le service a été perturbé dans l’EEE en raison du règlement MiCA.

**Dernière vérification :** 2026-07-29

---

### N’accepte plus ZEC

Ces deux services figuraient auparavant sur cette page. La liste des devises en temps réel de chaque fournisseur a été vérifiée le 29 juillet 2026 : Zcash ne figure plus dans aucune des deux.

**CoinPayments** ne répertorie pas ZEC dans sa liste de pièces v2, sa liste historique ni son API des devises en temps réel ; son article Zcash redirige désormais vers la page d’accueil.

**CoinGate** ne répertorie pas ZEC sur sa page des devises prises en charge ni dans son API publique. Aucun retrait n’a été annoncé ; la raison et la date sont donc inconnues.

Si l’un de ces services réintègre Zcash, ajoutez-le de nouveau avec une date de vérification récente.

### Maintenir cette page à jour

La prise en charge des monnaies axées sur la confidentialité évolue ; la fiabilité de cette page dépend donc de la date de sa dernière vérification. Lors de votre révision :

1. Consultez la liste des devises ou l’API du fournisseur. Les listes de tiers étaient obsolètes pour les deux processeurs retirés ci-dessus.
2. Vérifiez quels types d’adresses Zcash sont pris en charge. « Prend en charge Zcash » signifie généralement que seules les adresses transparentes sont acceptées.
3. Mettez à jour la date de vérification dans le tableau et dans la section du fournisseur concerné.
