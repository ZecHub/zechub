<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Payment Processeurs

Huit façons d’accepter ZEC en tant que commerçant, comparées côte à côte. Chaque solution a été vérifiée sur le site et dans l’API du fournisseur le **29 juillet 2026**. La prise en charge des monnaies axées sur la confidentialité évolue souvent ; vérifiez donc les informations sur le site du fournisseur avant toute intégration.

## Lequel choisir ?

Pour bénéficier d’un maximum de confidentialité et de contrôle, utilisez **BTCPay Server**, un **CipherPay** auto-hébergé ou **Zcash Payment Service** si vous pouvez ajouter un peu de code à votre site. Ces trois solutions prennent en charge les paiements protégés, sont open source et ne détiennent pas vos fonds.

Pour accepter des paiements dans un magasin plutôt qu’en ligne, utilisez **Flexa**.

Pour une passerelle hébergée où les paiements transparents sont acceptables, utilisez **NOWPayments**. **Plisio** a suspendu les paiements (voir l’avis daté dans sa section ci-dessous) ; ne le choisissez donc pas pour le moment.

Un point important à rappeler : un processeur qui ne prend en charge que les paiements transparents publie chaque montant et chaque adresse de paiement sur la blockchain. De plus, avec tout processeur hébergé et non dépositaire, vous lui confiez votre clé pour lecture seule ; l’entreprise peut donc voir vos paiements, même si elle ne peut pas les dépenser. L’auto-hébergement est le seul moyen d’éviter cela.

**Avertissement concernant le service ZGo, 29 juillet 2026.** Le backend ZGo à l’adresse api.zgo.cash a renvoyé une erreur HTTP 503 sur tous les points de terminaison pendant la vérification de cette page. Le projet n’est pas abandonné et son responsable était actif dans la communauté ce mois-ci, mais vérifiez que le service fonctionne avant de vous y fier.

## Comparaison des options

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvIiwic3RhdHVzIjoidW5jbGVhciIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgdW5jbGVhciIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIGRlc3BpdGUgbWFya2V0aW5nIl0sWyJTaGllbGRlZCBaRUMiLCJOb3QgZG9jdW1lbnRlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUgQVBJLCAxLjUlIHdoaXRlIGxhYmVsIl0sWyJSZWdpb25zIC8gS1lDIiwiTm8gS1lDIHRvIHJlY2VpdmUiXV0sInZlcmlmaWVkIjoiMjAyNi0wNy0yOSIsImxvZ28iOiIiLCJpbml0aWFsIjoiUCJ9LHsibmFtZSI6IkJpbmFuY2UgUGF5IiwiaHJlZiI6Imh0dHBzOi8vcGF5LmJpbmFuY2UuY29tL2VuIiwiYW5jaG9yIjoiYmluYW5jZS1wYXkiLCJzdGF0dXMiOiJ0cmFuc3BhcmVudCIsInN0YXR1c0xhYmVsIjoiVHJhbnNwYXJlbnQgb25seSIsInJvd3MiOltbIkN1c3RvZHkiLCJDdXN0b2RpYWwsIG9mZi1jaGFpbiJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHNoaWVsZGVkIGRlcG9zaXRzIHJlamVjdGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiRnJlZSB3YWxsZXQgdG8gd2FsbGV0LCAwLjglIHBheW91dHMiXSxbIlJlZ2lvbnMgLyBLWUMiLCJHZW8tcmVzdHJpY3RlZCwgWkVDIGRlbGlzdGVkIGluIEZSLCBFUywgSVQsIFBMIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2JpbmFuY2VwYXktbWFyay5wbmciLCJpbml0aWFsIjoiQiJ9XQ==]]

### Comment lire les fiches

- **Garde des fonds** indique si le processeur détient votre ZEC. Non dépositaire signifie que les fonds vont vers un portefeuille que vous contrôlez.
- **ZEC protégé** indique si vous pouvez être payé dans le pool protégé. « Transparent uniquement » signifie que le montant et les adresses sont publics sur la blockchain.
- **Auto-hébergement** indique si vous pouvez exécuter le logiciel vous-même, sans entreprise intermédiaire.
- **Frais du commerçant** : les Zcash frais du réseau sont exclus ; quelqu’un les paie dans tous les cas.

Quand un fournisseur ne publie pas une information, la fiche indique « non précisé » ou « non documenté » au lieu de la deviner. Cela ne signifie pas « aucun ».

## [CipherPay](https://www.cipherpay.app)

*Acceptez Zcash en quelques minutes, sans dépositaire, sans données sur l’acheteur et sans intermédiaire.*

Vous confiez à CipherPay une clé pour lecture seule ; les paiements vont donc directement vers votre propre portefeuille et le service ne détient jamais vos fonds. Une nouvelle adresse est utilisée pour chaque facture.

Orchard uniquement. Il n’y a pas de prise en charge de Sapling ni des paiements transparents, même si le fichier README du dépôt mentionne Sapling.

Le coût est de 1 % par paiement, et il est entièrement gratuit si vous l’exécutez vous-même. L’ensemble est open source, sous forme de binaire Rust avec SQLite ou d’image Docker. Aucune vérification KYC n’est requise et les acheteurs n’ont pas besoin de compte.

Les intégrations comprennent Shopify, WooCommerce, une API REST, une page de paiement hébergée, des liens de paiement et des QR codes en personne.

Deux éléments sont à prendre en compte. Le service a été lancé en février 2026 et aucun audit de sécurité n’a été publié. De plus, pour l’offre hébergée, l’opérateur détient votre clé pour lecture seule et peut donc voir vos paiements. L’auto-hébergement élimine ce risque. Les paiements protégés sont également définitifs ; pour obtenir un remboursement, l’acheteur doit donc vous fournir une adresse.

**Dernière vérification :** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server est un processeur de paiement en cryptomonnaies open source et auto-hébergé.*

C’est l’option la plus sûre en matière de garde des fonds. Son backend de portefeuille est en lecture seule et ne détient ni phrase de récupération ni clé secrète ; même si le serveur était compromis, personne ne pourrait dépenser votre argent.

Paiements protégés uniquement, avec prise en charge de Sapling, Orchard et des adresses unifiées. Il n’y a pas de solution de repli transparente ; ne comptez donc pas dessus.

Pour l’installer, vous avez besoin de la version dérivée Docker de btcpay-zcash sur la branche feat/zec, ainsi que d’une clé pour lecture seule exportée depuis un portefeuille tel que Zkool ou Zingo. Par défaut, il communique avec un lightwalletd distant, ou vous pouvez exécuter vous-même Zebra et lightwalletd.

Une limite à connaître : le plugin utilise un seul portefeuille Zcash pour tous les magasins d’une instance ; ne l’exécutez donc pas sur un serveur partagé. La prise en charge de portefeuilles distincts par magasin est en cours de développement.

Le logiciel lui-même est gratuit. Vous payez les Zcash frais du réseau et les coûts d’hébergement.

**Dernière vérification :** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processeur Zcash payment gratuit et auto-hébergé pour les commerçants en ligne, exécuté dans un conteneur Docker ou intégré sous forme de crate Rust.*

Un processeur gratuit et open source (MIT), créé par Andrew Arnott, qui l’utilise déjà pour de vrais paiements dans sa propre application.

Il ne détient jamais qu’une clé entrante pour lecture seule (une UIVK). Il peut voir les paiements arriver, mais ne peut pas les dépenser ; même si le serveur était compromis, personne ne pourrait déplacer vos fonds. La clé reste sur votre propre serveur, de sorte qu’aucune entreprise ne voit vos paiements.

Chaque paiement utilise une nouvelle adresse unifiée avec les récepteurs Sapling et Orchard, sans récepteur transparent. Les paiements vont directement vers votre propre portefeuille.

Il n’y a ni frais, ni compte, ni compteur d’utilisation. Vous payez les Zcash frais du réseau et votre hébergement.

La solution doit être auto-hébergée : un conteneur Docker, ou une crate Rust intégrée à une application que vous exécutez déjà. Elle lit la chaîne depuis le serveur lightwalletd de votre choix ; vous n’avez donc pas besoin d’un nœud complet.

La configuration nécessite du code, pas un plugin. Au moment du paiement, votre site demande au service une adresse de paiement et un QR code, puis le service avertit votre site de l’arrivée des fonds au moyen de webhooks signés. Un client npm est disponible pour les backends JavaScript et TypeScript, ainsi qu’une [boutique de démonstration](https://github.com/nerdcash/zcash-payment-demo-store) open source dont vous pouvez reprendre le code. Il n’existe aucun plugin Shopify ni WooCommerce ; vous devez donc pouvoir modifier le code de votre site ou faire appel à un développeur qui le peut.

Points à prendre en compte. Le projet est récent : le dépôt a été créé en juin 2026, le client npm est en version 0.1, aucune version balisée n’a encore été publiée et aucun audit de sécurité n’est disponible. Son API ne possède pas de système de connexion ; gardez-la donc sur un réseau privé et ne l’exposez jamais à Internet. Enfin, comme pour tout paiement protégé, l’acheteur doit vous fournir une adresse pour obtenir un remboursement.

**Dernière vérification :** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo est une plateforme de paiement électronique qui relie directement votre client à vous, sans intervention de tiers.*

Un terminal de caisse utilisable dans un navigateur : un ordinateur portable, une tablette ou un téléphone se transforme ainsi en caisse. Un plugin WooCommerce et une API REST sont également disponibles. La solution a été créée par Vergara Technologies et financée par Zcash Community Grants, notamment pour la migration de zcashd vers Zebra.

Les fonds vont directement du client à votre portefeuille, sans intermédiaire.

Paiements protégés, avec prise en charge de Sapling et Orchard via les adresses unifiées, conformément à ZIP 321. Aucune source à jour n’indique une prise en charge des adresses transparentes ; cette page ne l’affirme donc plus.

Vous ne pouvez pas vraiment l’auto-héberger. ZGo gère l’infrastructure Zcash pour vous et ne publie aucun guide de déploiement. Le code source est public sur le propre serveur Git du responsable, même si la copie GitLab que l’on trouve généralement est un miroir obsolète de 2022.

La solution n’est pas gratuite non plus. ZGo vend des sessions prépayées et nécessite une session Pro pour WooCommerce, mais la page des tarifs est actuellement inaccessible ; aucun tarif n’est donc indiqué ici.

**Dernière vérification :** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa est un réseau de paiement qui permet aux clients de dépenser des actifs numériques, dont Zcash, dans des commerces à partir d’un portefeuille qu’ils contrôlent eux-mêmes.*

Flexa n’est pas une passerelle de paiement ; ce n’est donc pas une solution équivalente aux autres présentées ici. Le client ouvre un portefeuille compatible avec Flexa, comme Zodl, affiche un code à usage unique et le magasin le scanne. Il n’y a pas de facture ZEC ni de plugin de commerce en ligne.

Le client conserve ses propres pièces jusqu’au moment du paiement. En tant que commerçant, vous ne recevez jamais ZEC. Flexa vous règle dans la devise de votre choix ; la partie liée aux cryptomonnaies est donc prise en charge par ce service.

La propre annonce de Flexa décrit l’intégration Zcash comme permettant de payer avec des ZEC protégés. Le type d’adresse vers lequel Flexa effectue le paiement n’est publié nulle part.

Les frais s’élèvent à 1 % par paiement ; la conversion et la garde des fonds sont incluses sans coût supplémentaire.

Le service fonctionne aux États-Unis et, depuis juillet 2026, dans 37 pays et territoires SEPA. Il n’est pas précisé si ZEC peut notamment être dépensé en Europe.

**Dernière vérification :** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments est une passerelle de paiement en cryptomonnaies qui permet aux commerçants d’accepter facilement Zcash payments et les dons.*

Aucune prise en charge des paiements protégés. La documentation recommande de définir une adresse transparente pour Zcash, et ZEC est la seule monnaie qu’elle mentionne spécifiquement à ce sujet. Chaque paiement reçu est public sur la blockchain.

Non dépositaire par défaut. La FAQ indique que le service ne stocke pas les fonds et ne détient jamais les clés privées. Un solde avec garde des fonds est proposé en option ; vérifiez donc les paramètres de votre compte si vous voulez vous en assurer.

Les frais s’élèvent à 0,5 % pour un paiement direct, ou à 1 % pour les paiements multidevises, à taux fixe ou avec « frais payés par l’utilisateur », auxquels s’ajoutent les frais du réseau.

Le service est disponible partout dans le monde, sauf là où la loi l’interdit. Aucune vérification KYC n’est nécessaire pour commencer à accepter des cryptomonnaies ; elle ne l’est que pour retirer des fonds en monnaie fiduciaire.

**Dernière vérification :** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio est une passerelle de paiement en cryptomonnaies qui a annoncé la prise en charge de Zcash. Le traitement des paiements est actuellement suspendu ; consultez l’avis daté ci-dessus.*

> **Paiements suspendus — vérification du 12 novembre 2026.** La Plisio[page d’accueil](https://plisio.net/) de indique que les paiements entrants et sortants sont temporairement suspendus pendant les travaux de rétablissement du service. Vérifiez auprès du fournisseur avant d’envoyer des fonds. Sa page consacrée à Zcash renvoie actuellement une erreur 404 ; cela ne prouve pas que ZEC a été retiré de la liste des monnaies prises en charge. Les informations ci-dessous sur les frais, la garde des fonds et les types d’adresses pris en charge ont été vérifiées pour la dernière fois le 29 juillet 2026 et n’ont pas été revérifiées depuis.

Considérez le service comme dépositaire. La communication de Plisio le présente comme non dépositaire, mais ses propres pages d’aide décrivent des soldes détenus sur la plateforme, un stockage à froid et une procédure de retrait. L’affirmation selon laquelle le service est non dépositaire n’a pas pu être confirmée.

Plisio ne précise jamais quels types d’adresses Zcash il utilise ; partez donc du principe que les adresses sont transparentes jusqu’à confirmation du contraire.

Le portefeuille est gratuit, la passerelle et l’API coûtent 0,5 %, et l’offre White Label coûte 1,5 %. White Label est une version rebaptisée de leur service hébergé, et non une solution auto-hébergée.

Aucune vérification KYC n’est nécessaire pour recevoir des paiements, et aucune liste des pays soumis à des restrictions n’est publiée.

**Dernière vérification :** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay est une plateforme de paiement en cryptomonnaies qui prend en charge Zcash payments.*

Binance refuse les ZEC envoyés depuis des adresses protégées. C’est pour remédier à ce rejet que les adresses TEX ont été créées.

Le service est entièrement dépositaire. Les paiements circulent off-chain entre les portefeuilles Binance Pay, et vous devez disposer d’un compte Binance vérifié.

Les transferts de portefeuille à portefeuille sont gratuits. Les versements aux commerçants coûtent 0,8 %, dans la limite de 5 USD, et les commerçants Mini Program paient 1 %.

Vérifiez la disponibilité dans votre région avant de compter sur ce service. Binance Pay n’est pas proposé dans certains pays et secteurs d’activité, ZEC n’est plus disponible pour les utilisateurs en France, en Espagne, en Italie et en Pologne depuis 2023, et le service dans l’EEE a été perturbé par MiCA.

**Dernière vérification :** 2026-07-29

## N’accepte plus ZEC

Ces deux solutions figuraient auparavant sur cette page. La liste des monnaies en vigueur de chaque fournisseur a été vérifiée le 29 juillet 2026 ; Zcash ne figure plus chez aucun des deux.

**CoinPayments** ne mentionne pas ZEC dans sa liste v2 des monnaies, dans sa liste historique ni dans son API des monnaies disponibles. Son Zcash article redirige maintenant vers la page d’accueil.

**CoinGate** ne mentionne pas ZEC dans la page des monnaies prises en charge ni dans son API publique. Aucun retrait de la liste n’a été annoncé ; la raison et la date sont donc inconnues.

Si l’un de ces services accepte de nouveau Zcash, ajoutez-le à nouveau avec une date de vérification récente.

## Tenir cette page à jour

La prise en charge des monnaies axées sur la confidentialité évolue ; l’exactitude de cette page dépend donc de la date de sa dernière vérification. Lors de votre vérification :

1. Consultez la liste des monnaies du fournisseur ou son API. Les listes de tiers n’étaient pas à jour pour les deux processeurs retirés ci-dessus.
2. Vérifiez quels types d’adresses Zcash sont pris en charge. « Prend en charge Zcash » signifie généralement que seules les adresses transparentes sont acceptées.
3. Mettez à jour la date de vérification dans le tableau et dans la section du fournisseur concerné.
