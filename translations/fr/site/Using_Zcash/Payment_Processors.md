<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Modifier la page"/>
</a>

# Zcash Payment Processeurs

Huit façons d’accepter ZEC en tant que commerçant, comparées côte à côte. Chaque option a été vérifiée sur le site et l’API de son fournisseur le **29 juillet 2026**. La prise en charge des monnaies axées sur la confidentialité évolue souvent : vérifiez les informations sur le site du fournisseur avant toute intégration.

## Lequel choisir

Pour bénéficier d’un maximum de confidentialité et de contrôle, utilisez **BTCPay Server**, un **CipherPay** que vous hébergez vous-même, ou **Zcash Payment Service** si vous pouvez ajouter un peu de code à votre site. Ces trois solutions prennent en charge les paiements protégés, sont open source et ne détiennent pas vos fonds.

Pour accepter des paiements dans un magasin plutôt qu’en ligne, utilisez **Flexa**.

Pour une passerelle hébergée où les paiements transparents sont acceptables, utilisez **NOWPayments**. **Plisio** a suspendu les paiements (voir l’avis daté dans sa fiche ci-dessous) : ne le choisissez donc pas pour le moment.

Une mise en garde à garder à l’esprit : un processeur qui ne prend en charge que les paiements transparents publie chaque montant et chaque adresse de paiement sur la blockchain. Et avec tout processeur hébergé non dépositaire, vous lui confiez votre clé pour lecture seule : l’entreprise peut donc voir vos paiements, même si elle ne peut pas les dépenser. L’auto-hébergement est le seul moyen d’éviter cela.

**Avertissement concernant le service ZGo, 29 juillet 2026.** Le service dorsal ZGo à api.zgo.cash a renvoyé une erreur HTTP 503 sur tous les points de terminaison pendant la vérification de cette page. Le projet n’est pas abandonné et son responsable était actif dans la communauté ce mois-ci, mais vérifiez que le service fonctionne avant de vous y fier.

## Comparaison des options

[[processors:W3sibmFtZSI6IkNpcGhlclBheSIsImhyZWYiOiJodHRwczovL3d3dy5jaXBoZXJwYXkuYXBwIiwiYW5jaG9yIjoiY2lwaGVycGF5Iiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsIl0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIE9yY2hhcmQgdmlhIFVuaWZpZWQgQWRkcmVzc2VzIl0sWyJTZWxmLWhvc3QiLCJZZXMsIG9wZW4gc291cmNlIl0sWyJNZXJjaGFudCBmZWUiLCIxJSBwZXIgcGF5bWVudCwgZnJlZSBpZiBzZWxmLWhvc3RlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQywgcmVnaW9ucyBub3Qgc3RhdGVkIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2NpcGhlcnBheS1tYXJrLnBuZyIsImluaXRpYWwiOiJDIn0seyJuYW1lIjoiQlRDUGF5IFNlcnZlciIsImhyZWYiOiJodHRwczovL2dpdGh1Yi5jb20vYnRjcGF5LXpjYXNoL2J0Y3BheXNlcnZlci16Y2FzaC1wbHVnaW4iLCJhbmNob3IiOiJidGNwYXktc2VydmVyIiwic3RhdHVzIjoic2hpZWxkZWQiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIFpFQyIsInJvd3MiOltbIkN1c3RvZHkiLCJOb24tY3VzdG9kaWFsLCB2aWV3IGtleSBvbmx5Il0sWyJTaGllbGRlZCBaRUMiLCJZZXMsIHNoaWVsZGVkIG9ubHkgKFNhcGxpbmcsIE9yY2hhcmQsIFVBKSJdLFsiU2VsZi1ob3N0IiwiWWVzLCBvcGVuIHNvdXJjZSJdLFsiTWVyY2hhbnQgZmVlIiwiTm9uZSwgeW91IHBheSBuZXR3b3JrIGZlZXMgb25seSJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCwgbm8gS1lDIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiL2NvbnRlbnQtaW1hZ2VzL2J0Y3BheS1tYXJrLnBuZyIsImluaXRpYWwiOiJCIn0seyJuYW1lIjoiWmNhc2ggUGF5bWVudCBTZXJ2aWNlIiwiaHJlZiI6Imh0dHBzOi8vZ2l0aHViLmNvbS9uZXJkY2FzaC96Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJhbmNob3IiOiJ6Y2FzaC1wYXltZW50LXNlcnZpY2UiLCJzdGF0dXMiOiJzaGllbGRlZCIsInN0YXR1c0xhYmVsIjoiU2hpZWxkZWQgWkVDIiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwsIGluY29taW5nIHZpZXcga2V5IG9ubHkiXSxbIlNoaWVsZGVkIFpFQyIsIlllcywgc2hpZWxkZWQgb25seSAoU2FwbGluZyBhbmQgT3JjaGFyZCkiXSxbIlNlbGYtaG9zdCIsIlllcywgc2VsZi1ob3N0ZWQgb25seSwgb3BlbiBzb3VyY2UiXSxbIk1lcmNoYW50IGZlZSIsIk5vbmUsIHlvdSBwYXkgbmV0d29yayBmZWVzIG9ubHkiXSxbIlJlZ2lvbnMgLyBLWUMiLCJObyBhY2NvdW50LCBubyBLWUMiXV0sInZlcmlmaWVkIjoiMjAyNi0xMS0wMSIsImxvZ28iOiIiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IlpHbyIsImhyZWYiOiJodHRwczovL3pnby5jYXNoLyIsImFuY2hvciI6InpnbyIsInN0YXR1cyI6InNoaWVsZGVkIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCBaRUMiLCJyb3dzIjpbWyJDdXN0b2R5IiwiTm9uLWN1c3RvZGlhbCJdLFsiU2hpZWxkZWQgWkVDIiwiWWVzLCBTYXBsaW5nIGFuZCBPcmNoYXJkIl0sWyJTZWxmLWhvc3QiLCJObywgaG9zdGVkIHNlcnZpY2UiXSxbIk1lcmNoYW50IGZlZSIsIlByZXBhaWQgc2Vzc2lvbiwgcHJpY2Ugbm90IHB1Ymxpc2hlZCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyBzdGF0ZWQsIHJlZ2lvbnMgbm90IHN0YXRlZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy96Z28tcHJwMi00OTc2NzkwMzliLndlYnAiLCJpbml0aWFsIjoiWiJ9LHsibmFtZSI6IkZsZXhhIiwiaHJlZiI6Imh0dHBzOi8vZmxleGEuY28vIiwiYW5jaG9yIjoiZmxleGEiLCJzdGF0dXMiOiJ1bmNsZWFyIiwic3RhdHVzTGFiZWwiOiJTaGllbGRlZCB1bmNsZWFyIiwicm93cyI6W1siQ3VzdG9keSIsIkN1c3RvbWVyIHNlbGYtY3VzdG9keSwgbWVyY2hhbnQgc2V0dGxlcyBpbiBmaWF0Il0sWyJTaGllbGRlZCBaRUMiLCJDdXN0b21lciBzcGVuZHMgc2hpZWxkZWQsIHJlY2VpdmluZyBzaWRlIG5vdCBkb2N1bWVudGVkIl0sWyJTZWxmLWhvc3QiLCJObyJdLFsiTWVyY2hhbnQgZmVlIiwiMSUgcGVyIHBheW1lbnQiXSxbIlJlZ2lvbnMgLyBLWUMiLCJVUyBhbmQgMzcgU0VQQSBjb3VudHJpZXMsIFpFQyBpbiBFVSB1bmNvbmZpcm1lZCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9mbGV4YS1tYXJrLnBuZyIsImluaXRpYWwiOiJGIn0seyJuYW1lIjoiTk9XUGF5bWVudHMiLCJocmVmIjoiaHR0cHM6Ly9ub3dwYXltZW50cy5pby9zdXBwb3J0ZWQtY29pbnMvemNhc2gtcGF5bWVudHMiLCJhbmNob3IiOiJub3dwYXltZW50cyIsInN0YXR1cyI6InRyYW5zcGFyZW50Iiwic3RhdHVzTGFiZWwiOiJUcmFuc3BhcmVudCBvbmx5Iiwicm93cyI6W1siQ3VzdG9keSIsIk5vbi1jdXN0b2RpYWwgYnkgZGVmYXVsdCJdLFsiU2hpZWxkZWQgWkVDIiwiTm8sIHRyYW5zcGFyZW50IGFkZHJlc3Mgb25seSJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIjAuNSUsIG9yIDElIHdpdGggY29udmVyc2lvbiJdLFsiUmVnaW9ucyAvIEtZQyIsIkdsb2JhbCBleGNlcHQgd2hlcmUgcHJvaGliaXRlZCwgbm8gS1lDIHRvIHN0YXJ0Il1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6Ik4ifSx7Im5hbWUiOiJQbGlzaW8g4oCUIHBheW1lbnRzIHN1c3BlbmRlZCIsImhyZWYiOiJodHRwczovL3BsaXNpby5uZXQvIiwiYW5jaG9yIjoicGxpc2lvLXBheW1lbnRzLXN1c3BlbmRlZCIsInN0YXR1cyI6InVuY2xlYXIiLCJzdGF0dXNMYWJlbCI6IlNoaWVsZGVkIHVuY2xlYXIiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBkZXNwaXRlIG1hcmtldGluZyJdLFsiU2hpZWxkZWQgWkVDIiwiTm90IGRvY3VtZW50ZWQiXSxbIlNlbGYtaG9zdCIsIk5vIl0sWyJNZXJjaGFudCBmZWUiLCIwLjUlIEFQSSwgMS41JSB3aGl0ZSBsYWJlbCJdLFsiUmVnaW9ucyAvIEtZQyIsIk5vIEtZQyB0byByZWNlaXZlIl1dLCJ2ZXJpZmllZCI6IjIwMjYtMDctMjkiLCJsb2dvIjoiIiwiaW5pdGlhbCI6IlAifSx7Im5hbWUiOiJCaW5hbmNlIFBheSIsImhyZWYiOiJodHRwczovL3BheS5iaW5hbmNlLmNvbS9lbiIsImFuY2hvciI6ImJpbmFuY2UtcGF5Iiwic3RhdHVzIjoidHJhbnNwYXJlbnQiLCJzdGF0dXNMYWJlbCI6IlRyYW5zcGFyZW50IG9ubHkiLCJyb3dzIjpbWyJDdXN0b2R5IiwiQ3VzdG9kaWFsLCBvZmYtY2hhaW4iXSxbIlNoaWVsZGVkIFpFQyIsIk5vLCBzaGllbGRlZCBkZXBvc2l0cyByZWplY3RlZCJdLFsiU2VsZi1ob3N0IiwiTm8iXSxbIk1lcmNoYW50IGZlZSIsIkZyZWUgd2FsbGV0IHRvIHdhbGxldCwgMC44JSBwYXlvdXRzIl0sWyJSZWdpb25zIC8gS1lDIiwiR2VvLXJlc3RyaWN0ZWQsIFpFQyBkZWxpc3RlZCBpbiBGUiwgRVMsIElULCBQTCJdXSwidmVyaWZpZWQiOiIyMDI2LTA3LTI5IiwibG9nbyI6Ii9jb250ZW50LWltYWdlcy9iaW5hbmNlcGF5LW1hcmsucG5nIiwiaW5pdGlhbCI6IkIifV0=]]

### Comment lire les fiches

- **Garde des fonds** indique si le processeur détient votre ZEC. « Non dépositaire » signifie que les fonds sont envoyés vers un portefeuille que vous contrôlez.
- **ZEC protégés** indique si vous pouvez recevoir des paiements dans le pool protégé. « Transparent uniquement » signifie que le montant et les adresses sont publics sur la blockchain.
- **Auto-hébergement** indique si vous pouvez exécuter vous-même le logiciel, sans entreprise intermédiaire.
- **Frais du commerçant** exclut les Zcash frais de réseau, qui sont payés par quelqu’un dans tous les cas.

Lorsqu’un fournisseur ne publie pas une information, la fiche indique « non précisé » ou « non documenté » plutôt que de faire des suppositions. Cela ne signifie pas « aucun ».

## [CipherPay](https://www.cipherpay.app)

*Acceptez Zcash en quelques minutes, sans dépositaire, sans données sur l’acheteur et sans intermédiaire.*

Vous confiez à CipherPay une clé pour lecture seule : les paiements sont donc envoyés directement vers votre propre portefeuille, sans que le service détienne jamais vos fonds. Une nouvelle adresse est créée pour chaque facture.

Orchard uniquement. Il n’y a pas de Sapling ni de prise en charge des paiements transparents, même si le fichier README du dépôt mentionne Sapling.

Le coût est de 1 % par paiement, et le service est entièrement gratuit si vous l’exécutez vous-même. Le tout est open source, sous forme de binaire Rust avec SQLite ou d’image Docker. Aucune vérification KYC n’est requise, et les acheteurs n’ont pas besoin de compte.

Les intégrations comprennent Shopify, WooCommerce, une API REST, une page de paiement hébergée, des liens de paiement et des codes QR pour les paiements en personne.

Deux points à prendre en compte. Le service a été lancé en février 2026 et aucun audit de sécurité n’a été publié. De plus, pour l’offre hébergée, l’opérateur détient votre clé pour lecture seule et peut donc voir vos paiements. L’auto-hébergement permet d’éviter cela. Les paiements protégés sont également irréversibles : pour obtenir un remboursement, l’acheteur doit vous fournir une adresse.

**Dernière vérification :** 2026-07-29

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)

*BTCPay Server est un processeur de paiements en cryptomonnaie open source que vous hébergez vous-même.*

C’est l’option qui offre le meilleur contrôle sur la garde des fonds. Son service de portefeuille dorsal est en lecture seule et ne détient ni phrase de récupération ni clé secrète : même si le serveur était compromis, personne ne pourrait dépenser vos fonds.

Les paiements protégés uniquement sont pris en charge, notamment via Sapling, Orchard et les adresses unifiées. Aucun paiement transparent n’est possible : ne comptez donc pas sur cette option.

Pour l’installer, vous avez besoin de la branche feat/zec du fork btcpay-zcash Docker, ainsi que d’une clé pour lecture seule exportée depuis un portefeuille tel que Zkool ou Zingo. Par défaut, le service se connecte à distance à un lightwalletd, ou vous pouvez exécuter vous-même Zebra et lightwalletd.

Il y a une limitation à connaître : l’extension utilise un seul portefeuille Zcash pour tous les magasins d’une même instance. Ne l’exécutez donc pas sur un serveur partagé. La prise en charge de portefeuilles distincts par magasin est en cours de développement.

Le logiciel lui-même est gratuit. Vous payez Zcash frais de réseau et les coûts d’hébergement.

**Dernière vérification :** 2026-07-29

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

*Un processeur Zcash payment gratuit et que vous hébergez vous-même, destiné aux commerçants en ligne, à exécuter dans un conteneur Docker ou à intégrer sous forme de caisse Rust.*

Un processeur gratuit et open source (MIT), créé par Andrew Arnott, qui l’utilise déjà pour recevoir des paiements réels dans sa propre application.

Il ne détient jamais qu’une clé de visualisation des paiements entrants (une UIVK). Il peut voir les paiements arriver, mais ne peut pas les dépenser : même si le serveur était compromis, personne ne pourrait déplacer vos fonds. La clé reste sur votre propre serveur, de sorte qu’aucune entreprise ne voit non plus vos paiements.

Chaque paiement reçoit une nouvelle adresse unifiée avec des récepteurs Sapling et Orchard, sans récepteur transparent. Les paiements sont envoyés directement vers votre propre portefeuille.

Il n’y a aucuns frais, aucun compte et aucun compteur d’utilisation. Vous payez Zcash frais de réseau et votre hébergement.

Le service doit être hébergé par vos soins : dans un conteneur Docker ou sous forme de caisse Rust intégrée à une application que vous exécutez déjà. Il lit la chaîne depuis un serveur lightwalletd de votre choix : vous n’avez donc pas besoin d’un nœud complet.

La configuration nécessite du code, et non une extension. Au moment du paiement, votre site demande au service une adresse de paiement et un code QR, puis le service avertit votre site de l’arrivée des fonds par des webhooks signés. Un client npm est disponible pour les environnements dorsaux JavaScript et TypeScript, ainsi qu’un [magasin de démonstration](https://github.com/nerdcash/zcash-payment-demo-store) open source dont vous pouvez reprendre le code. Il n’existe pas d’extension Shopify ni WooCommerce : vous devez donc pouvoir modifier le code de votre site, ou faire appel à un développeur qui le peut.

Points à prendre en compte. Le projet est récent : le dépôt a été créé en juin 2026, le client npm est en version 0.1, aucune version balisée n’a encore été publiée et aucun audit de sécurité n’est disponible. Son API ne dispose pas de son propre système de connexion : gardez-la sur un réseau privé et ne l’exposez jamais à Internet. Enfin, comme pour tout paiement protégé, un remboursement nécessite que l’acheteur vous fournisse une adresse.

**Dernière vérification :** 2026-11-01

## [ZGo](https://zgo.cash/)

*ZGo est une plateforme de paiement électronique qui vous permet de recevoir directement les paiements de vos clients, sans intermédiaire.*

Un terminal de caisse dans un navigateur : un ordinateur portable, une tablette ou un téléphone devient votre caisse. Une extension WooCommerce et une API REST sont également disponibles. La solution a été créée par Vergara Technologies et financée par Zcash Community Grants, notamment pour la migration de zcashd vers Zebra.

Les fonds sont envoyés directement du client vers votre portefeuille, sans intermédiaire.

Les paiements protégés sont pris en charge, notamment via Sapling et Orchard avec les adresses unifiées, et le service suit ZIP 321. Aucune source actuelle n’indique qu’il prend en charge les adresses transparentes : cette page ne l’affirme donc plus.

Vous ne pouvez pas vraiment l’héberger vous-même. ZGo gère l’infrastructure Zcash pour vous et ne publie aucun guide de déploiement. Le code source est public sur le propre serveur Git du responsable du projet, même si la copie GitLab que l’on trouve généralement est un ancien miroir datant de 2022.

Le service n’est pas gratuit. ZGo vend des sessions prépayées et nécessite une session Pro pour WooCommerce, mais la page des tarifs est actuellement inaccessible : aucun prix n’est donc indiqué ici.

**Dernière vérification :** 2026-07-29

## [Flexa](https://flexa.co/)

*Flexa est un réseau de paiement qui permet aux clients de dépenser des actifs numériques, notamment Zcash, dans des commerces à partir d’un portefeuille dont ils gardent la maîtrise.*

Flexa n’est pas une passerelle de paiement en caisse : ce n’est donc pas une solution de remplacement aux autres options présentées ici. Le client ouvre un portefeuille compatible avec Flexa, par exemple Zodl, affiche un code à usage unique, puis le magasin le scanne. Il n’y a ni facture ZEC ni extension de commerce électronique.

Le client garde ses propres monnaies jusqu’au moment du paiement. En tant que commerçant, vous ne recevez jamais ZEC. Flexa effectue le règlement dans la devise de votre choix et prend donc en charge la partie liée aux cryptomonnaies.

L’annonce de Flexa décrit l’intégration Zcash comme permettant de payer avec ZEC protégés. Le type d’adresse auquel Flexa envoie les fonds n’est publié nulle part.

Les frais sont de 1 % par paiement, conversion et garde comprises sans supplément.

Le service est disponible aux États-Unis et, depuis juillet 2026, dans 37 pays et territoires SEPA. La possibilité de dépenser ZEC en particulier en Europe n’est pas précisée.

**Dernière vérification :** 2026-07-29

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)

*NOWPayments est une passerelle de paiement en cryptomonnaies qui permet aux commerçants d’accepter facilement Zcash payments et les dons.*

Aucune prise en charge des paiements protégés. La documentation indique de configurer une adresse transparente pour Zcash, et ZEC est la seule monnaie mentionnée spécifiquement à cet égard. Chaque paiement reçu est public sur la blockchain.

Le service est non dépositaire par défaut. Sa FAQ indique qu’il ne conserve pas les fonds et ne détient jamais les clés privées. Un solde avec garde est proposé en option : vérifiez les paramètres de votre compte si vous voulez vous en assurer.

Les frais s’élèvent à 0,5 % pour un paiement direct, ou à 1 % pour les paiements multidevises, à taux fixe ou avec « frais payés par l’utilisateur », auxquels s’ajoutent les frais de réseau.

Le service est disponible partout dans le monde, sauf là où la loi l’interdit. Aucune vérification KYC n’est requise pour commencer à accepter des cryptomonnaies : elle est nécessaire uniquement pour retirer des monnaies fiduciaires.

**Dernière vérification :** 2026-07-29

## [Plisio](https://plisio.net/)

*Plisio est une passerelle de paiement en cryptomonnaies qui a annoncé la prise en charge de Zcash. Le traitement des paiements est actuellement suspendu ; consultez l’avis daté ci-dessus.*

> **Paiements suspendus — vérification effectuée le 12 novembre 2026.** La Plisio[page d’accueil](https://plisio.net/) indique que les paiements entrants et sortants sont temporairement suspendus pendant les travaux de rétablissement du service. Vérifiez auprès du fournisseur avant d’envoyer des fonds. La page consacrée à Zcash renvoie actuellement une erreur 404 ; cela ne permet pas d’établir que ZEC a été retiré de la liste des monnaies prises en charge. Les informations ci-dessous sur les frais, la garde des fonds et les types d’adresse ont été vérifiées pour la dernière fois le 29 juillet 2026 et n’ont pas été revérifiées depuis.

Considérez le service comme dépositaire. Les communications commerciales de Plisio le présentent comme non dépositaire, mais ses propres pages d’aide mentionnent des soldes détenus sur la plateforme, un stockage à froid et une procédure de retrait. L’affirmation selon laquelle le service est non dépositaire n’a pas pu être confirmée.

Plisio ne précise jamais quels types d’adresses Zcash il utilise : partez donc du principe qu’elles sont transparentes, jusqu’à confirmation du contraire.

Le portefeuille est gratuit ; la passerelle et l’API coûtent 0,5 %, et l’offre en marque blanche coûte 1,5 %. L’offre en marque blanche est une version rebaptisée de leur service hébergé, et non une solution à héberger vous-même.

Aucune vérification KYC n’est nécessaire pour recevoir des paiements, et aucune liste des pays soumis à des restrictions n’est publiée.

**Dernière vérification :** 2026-07-29

## [Binance Pay](https://pay.binance.com/en)

*Binance Pay est une plateforme de paiement en cryptomonnaies qui prend en charge Zcash payments.*

Binance rejette les ZEC envoyés depuis des adresses protégées. C’est pour contourner ce rejet que les adresses TEX ont été créées.

Le service est entièrement dépositaire. Les paiements sont transférés hors chaîne entre les portefeuilles Binance Pay, et vous devez posséder un compte Binance vérifié.

Les transferts de portefeuille à portefeuille sont gratuits. Les versements aux commerçants coûtent 0,8 %, dans la limite de 5 USD, et les commerçants utilisant les mini-programmes paient 1 %.

Vérifiez la disponibilité du service dans votre région avant de compter dessus. Binance Pay n’est pas proposé dans certains pays et secteurs, ZEC a été retiré de la liste des services accessibles aux utilisateurs en France, en Espagne, en Italie et en Pologne depuis 2023, et le service est perturbé dans l’EEE en raison de MiCA.

**Dernière vérification :** 2026-07-29

## N’accepte plus ZEC

Ces deux services figuraient auparavant sur cette page. La liste des monnaies actuellement prises en charge par chaque fournisseur a été vérifiée le 29 juillet 2026 : Zcash ne figure plus dans aucune des deux.

**CoinPayments** ne mentionne ZEC ni dans sa liste de monnaies v2, ni dans sa liste historique, ni dans son API des monnaies disponibles. De plus, son article Zcash redirige désormais vers la page d’accueil.

**CoinGate** ne mentionne pas ZEC dans sa page consacrée aux monnaies prises en charge ni dans son API publique. Aucun retrait de la liste n’a été annoncé : la raison et la date ne sont donc pas connues.

Si l’un ou l’autre réintègre Zcash, ajoutez-le à nouveau en indiquant une nouvelle date de vérification.

## Maintenir cette page à jour

La prise en charge des monnaies axées sur la confidentialité évolue : la fiabilité de cette page dépend donc de la date de sa dernière vérification. Lors de votre révision :

1. Vérifiez la liste des monnaies du fournisseur ou son API. Les listes de tiers étaient obsolètes pour les deux processeurs retirés ci-dessus.
2. Vérifiez les types d’adresses Zcash pris en charge. « Prend en charge Zcash » signifie généralement que seules les adresses transparentes sont prises en charge.
3. Mettez à jour la date de vérification dans le tableau et dans la section consacrée au fournisseur.
