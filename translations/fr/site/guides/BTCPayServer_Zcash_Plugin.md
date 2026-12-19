<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server avec prise en charge de Zcash : guide complet d’installation et d’intégration

BTCPay Server permet à un commerçant de créer des factures et d’accepter directement des ZEC dans un portefeuille qu’il contrôle. Le plugin Zcash relie chaque boutique à un compte de réception distinct via une clé pour lecture seule, afin que le serveur de paiement puisse détecter les paiements sans détenir les clés nécessaires pour les dépenser.

Ce guide couvre le **plugin Zcash 2.0.0**, publié le **30 novembre 2026**, ainsi que le déploiement officiel de Docker. La version 2.0 ajoute plusieurs portefeuilles de boutique, un backend Zkool GraphQL et des notifications du mempool. Sa version minimale déclarée de BTCPay Server est **2.3.7**. Consultez les [notes de version](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) et les [exigences du plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Vous acceptez déjà des ZEC avec un ancien plugin ? Lisez [Mettre à niveau une boutique existante](#upgrading-an-existing-store) avant de modifier le plugin ou le service de portefeuille. L’ancien portefeuille global n’est pas automatiquement converti en portefeuilles de boutique indépendants.

<a id="table-of-contents"></a>

## Sommaire

- [Confidentialité et contrôle des fonds](#privacy-and-control-of-funds)
- [Installer BTCPay Server avec Zcash](#installing-btcpay-server-with-zcash)
- [Choisir une connexion lightwalletd](#choosing-a-lightwalletd-connection)
- [Connecter un portefeuille de boutique](#connecting-a-store-wallet)
- [Mettre à niveau une boutique existante](#upgrading-an-existing-store)
- [Tester un paiement](#testing-a-payment)
- [Connecter votre site web](#connecting-your-website)
- [Héberger chez vous](#hosting-at-home)
- [Documentation](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Confidentialité et contrôle des fonds (Zcash payment)

Un paiement Zcash (Zcash payment) entièrement protégé masque l’expéditeur, le destinataire et le montant transféré aux observateurs de la blockchain publique. La transaction existe toujours sur la blockchain, et des informations telles que ses frais restent publiques. Un paiement impliquant une adresse transparente expose des informations de ce côté transparent. Consultez [Anatomie d’une transaction Zcash](https://zodl.com/anatomy-of-zcash/).

La protection ne supprime pas les informations qu’un client fournit à une boutique. Le commerçant connaît toujours les détails de la commande et du paiement ; le serveur de paiement et tous les services traitant son trafic web disposent également de leur propre visibilité. Protégez les dossiers clients ainsi que les données de paiement.

<a id="how-btcpay-server-works"></a>

Dans le plugin 2.0, le cheminement du paiement est le suivant :

1. Votre site web demande à BTCPay Server de créer une facture.
2. Le plugin demande une adresse de réception au compte Zkool de la boutique, en lecture seule.
3. Zkool analyse les données Zcash fournies par un service `lightwalletd` public ou auto-hébergé.
4. BTCPay suit le paiement et met à jour la facture conformément à ses paramètres de confirmation.
5. Votre site web reçoit une notification ou vérifie la facture via l’API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Gardez le portefeuille de dépense et sa phrase de récupération séparés du serveur. Importez uniquement la **Unified Full Viewing Key (UFVK)** dans BTCPay. Une clé pour lecture seule révèle des informations sur le portefeuille, mais ne peut pas autoriser une dépense. Elle reste sensible : toute personne qui l’obtient peut examiner l’activité qu’elle couvre.

Chaque boutique a besoin de son propre compte Zcash distinct. Plusieurs boutiques peuvent partager le service Zkool de l’hôte, mais l’administrateur de l’hôte peut voir leurs informations de paiement. Il s’agit d’une séparation entre les comptes des boutiques au sein d’un service partagé, et non d’un secret vis-à-vis de l’opérateur du serveur. Le [README du plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) décrit cette configuration.

Garder les clés de dépense hors du serveur protège les fonds existants contre une dépense effectuée avec une clé pour lecture seule volée. Cela ne rend pas une page de paiement compromise inoffensive : un attaquant contrôlant le site web pourrait remplacer l’adresse affichée aux futurs clients.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Installer BTCPay Server avec Zcash

### Préparer l’hôte

Utilisez un hôte Linux pris en charge, un accès administrateur au shell, un domaine et un stockage persistant pour la base de données BTCPay et les données de portefeuille. Utilisez une version actuelle de BTCPay compatible avec le plugin. Pour la configuration HTTPS publique ci-dessous, pointez le domaine vers l’hôte et respectez les exigences de BTCPay concernant les ports et le pare-feu. Suivez les [instructions officielles de déploiement de Docker](https://docs.btcpayserver.org/Docker/installation/) pour les prérequis du système d’exploitation et l’installation de Docker.

La configuration Zcash par défaut utilise un service `lightwalletd` public et ne télécharge pas un nœud Zcash complet. Exécuter votre propre nœud Zebra nécessite sensiblement plus de mémoire et d’espace disque ; utilisez les exigences actuelles de [Zebra](https://zebra.zfnd.org/user/requirements.html) pour dimensionner cet hôte.

### Installer un nouveau serveur

Exécutez ce qui suit dans le shell d’administration décrit par les instructions Docker de BTCPay. Remplacez `btcpay.example.com` par votre domaine :

```bash
mkdir -p ~/BTCPayServer
cd ~/BTCPayServer
git clone https://github.com/btcpayserver/btcpayserver-docker
cd btcpayserver-docker

export BTCPAY_HOST="btcpay.example.com"
export NBITCOIN_NETWORK="mainnet"
export BTCPAYGEN_CRYPTO1="zec"
export BTCPAYGEN_LIGHTNING="none"
export BTCPAYGEN_REVERSEPROXY="nginx"

. ./btcpay-setup.sh -i
```

Cet exemple active ZEC. Pour accepter également Bitcoin, exécutez `export BTCPAYGEN_CRYPTO2="btc"` avant de lancer la configuration et prévoyez les ressources pour le nœud supplémentaire. Dans une installation existante, conservez ses devises activées et ses autres paramètres ; ajoutez ZEC dans un emplacement `BTCPAYGEN_CRYPTO` inutilisé.

Utilisez le **dépôt officiel `btcpayserver/btcpayserver-docker`**. Son fragment actuel [Zcash](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) exécute Zkool GraphQL. Les anciennes instructions utilisant la branche `feat/zec` du fork `btcpay-zcash` décrivent l’ancien backend de portefeuille.

Ouvrez votre adresse HTTPS et enregistrez rapidement le premier compte ; il devient l’administrateur du serveur. Créez une boutique, puis ouvrez **Plugins → Répertoire des plugins** et installez **Zcash**. Confirmez que le paquet sélectionné est **2.0.0**, comme indiqué dans l’[entrée du répertoire des plugins](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), puis redémarrez BTCPay lorsque cela vous est demandé. Vérifiez le résultat dans **Plugins → Plugins installés**.

### Vérifier le service de portefeuille

Le fragment Docker actuel fournit ces paramètres BTCPay :

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

Le point de terminaison GraphQL est un service de gestion de portefeuille, et non un point de terminaison de paiement public. Le fragment par défaut autorise un accès non authentifié au sein du réseau Docker et ne publie pas le port 8000 sur l’hôte. Limitez l’accès aux services de confiance. Utilisez une base de données de réception dédiée ; ne connectez pas un service de portefeuille de dépense.

Pour un service Zkool géré séparément et authentifié par JWT, le plugin prend en charge `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Protégez la connexion et gérez l’expiration des jetons comme décrit dans la [référence de configuration](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Choisir une connexion lightwalletd

### Utiliser le service public par défaut

Le fragment `zcash` standard démarre Zkool avec `--lwd-url https://zec.rocks:443`. Aucun fragment supplémentaire n’est nécessaire. La disponibilité et la synchronisation dépendent de ce service ainsi que de votre propre hôte.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Se connecter à un autre service

Copiez le fragment Zcash actuel avant de le personnaliser :

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

Dans `zcash-external.custom.yml`, modifiez l’URL immédiatement après `--lwd-url` pour la remplacer par le point de terminaison `lightwalletd` choisi. Conservez le service Zkool, les volumes et les paramètres GraphQL de BTCPay dans le fichier. Utilisez TLS pour une connexion via un réseau public.

Pour un déploiement par ailleurs non personnalisé, sélectionnez-le avec :

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

Si vous utilisez déjà d’autres fragments facultatifs, conservez-les dans les listes séparées par des points-virgules et supprimez les sélections Zcash conflictuelles. Une entrée `.env` nommée `ZCASH_LIGHTWALLETD` ne modifie pas le point de terminaison dans le fragment actuel.

<a id="running-your-own-zcash-full-node"></a>

### Exécuter votre propre nœud

Le déploiement officiel comprend également un [Zcashfragment de nœud complet](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) contenant Zebra, `lightwalletd` et Zkool. Examinez ses images actuelles, ses exigences en ressources et sa configuration avant de l’activer. Dans une configuration sans autres fragments facultatifs, sélectionnez-le avec :

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Conservez les sélections de fragments sans rapport sur un hôte existant. Attendez que le nœud et le portefeuille de réception soient tous deux synchronisés avant d’accepter des paiements. Gardez l’interface RPC du nœud, `lightwalletd` et les interfaces de gestion de portefeuille privées ; la connexion locale fournie n’est pas chiffrée. Si vous exposez `lightwalletd` au-delà du réseau hôte de confiance, suivez ses [recommandations de production](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Connecter un portefeuille de boutique

1. Dans votre portefeuille de dépense, créez un compte de réception distinct pour cette boutique et sauvegardez ses informations de récupération. Utilisez un portefeuille capable d’exporter une **UFVK** pour ce compte.
2. Sélectionnez la bonne boutique dans BTCPay, puis ouvrez **Portefeuilles → ZEC**. L’importation de la clé nécessite l’autorisation de modifier la boutique.
3. Collez l’UFVK. Une UFVK de mainnet commence par `uview1`. Ne saisissez pas de phrase de récupération, de clé de dépense, d’adresse de paiement ordinaire ou d’ancienne clé pour lecture seule Sapling autonome.
4. Si vous fournissez une **hauteur de naissance**, utilisez une hauteur de bloc antérieure ou égale à la première activité du compte. Pour un compte nouvellement créé, notez la hauteur de la chaîne avant de recevoir son premier paiement. Pour un compte existant, utilisez sa date de naissance d’origine ou une hauteur antérieure afin que les paiements précédents soient inclus dans l’analyse.
5. Cliquez sur **Ajouter un compte** pour importer la clé. Une fois le compte de réception affiché, sélectionnez **Activé**, choisissez la politique de confirmation et cliquez sur **Enregistrer**. Attendez la synchronisation avant d’émettre des factures aux clients.

Par exemple, dans Zkool, ouvrez le compte de la boutique, choisissez **Sauvegarde** dans le menu du compte et sélectionnez **Complet** sur la page **Clés pour lecture seule**. Copiez la clé pour lecture seule complète unifiée, et non la clé entrante uniquement. Consultez les [instructions d’exportation de clés de Zkool](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

Le plugin vérifie que le compte de réception appartient à cette boutique et refuse les clés de réception qui se chevauchent déjà attribuées ailleurs. Utilisez des comptes distincts pour des boutiques indépendantes. Consultez l’[implémentation de configuration du portefeuille](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

La version 2.0 peut détecter les paiements avant leur minage. Ses paramètres ZEC incluent une option **Zéro confirmation**, des options de paiement confirmé et un seuil de confirmation personnalisé. Pour une configuration qui attend le minage, sélectionnez **Au moins une** ou un seuil supérieur. Le règlement sans confirmation signifie accepter un paiement avant son inclusion dans un bloc ; activez-le uniquement si cela correspond à votre politique d’exécution.

## Mettre à niveau une boutique existante

Les [notes de version 2.0.0](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) indiquent aux opérateurs existants de désactiver les paiements ZEC, de laisser expirer les factures existantes et de passer à un nouveau portefeuille et à une nouvelle clé pour lecture seule. La [documentation de migration](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) distingue les installations `walletd` héritées des boutiques utilisant déjà Zkool.

Pour une installation héritée :

1. Arrêtez de créer de nouvelles factures ZEC. Laissez les factures en cours se terminer ou expirer et rapprochez leurs paiements.
2. Sauvegardez ensemble la base de données PostgreSQL de BTCPay et les données de portefeuille correspondantes. Conservez l’ancien portefeuille et la sauvegarde de sa clé de dépense disponibles pour les paiements tardifs. Testez la mise à niveau sur une copie restaurée.
3. Mettez à jour le plugin vers **2.0.0** et exécutez `btcpay-update.sh` dans le déploiement officiel Docker pour obtenir le nouveau fragment de portefeuille. Si vous utilisez un fragment personnalisé, mettez également cette configuration à jour.
4. Créez un nouveau compte de réception. Si vous réutilisez une boutique BTCPay existante, effacez son ancienne configuration ZEC comme décrit ci-dessous avant d’importer la nouvelle UFVK dans **Portefeuilles → ZEC**.
5. Testez une nouvelle facture, puis émettez des factures de remplacement pour les commandes impayées et rouvrez le paiement ZEC.

Pour réutiliser une boutique qui possède toujours l’ancienne configuration ZEC, l’opération Greenfield documentée est `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Utilisez-la après avoir terminé les préparatifs de basculement, puis importez la nouvelle clé. Elle supprime le paramètre de méthode de paiement de la boutique tout en préservant l’historique des factures. Il s’agit d’une action de migration, et non d’une étape d’installation normale.

Un paiement envoyé à une ancienne adresse atteint toujours le portefeuille précédent. Rapprochez-le dans ce portefeuille ; la mise à niveau du plugin ne redirige pas les anciennes adresses et ne transfère pas les fonds.

Pour les boutiques utilisant déjà un backend Zkool de préversion, suivez les instructions distinctes du README : préservez la base de données de réception et l’identité de la boutique et du compte. Les importations vérifiées peuvent conserver leurs adresses, tandis qu’un ancien numéro et libellé de compte seuls ne suffisent pas à prouver que le compte a été importé en lecture seule. Restaurez ensemble la base de données, les données de portefeuille et le plugin correspondants si vous revenez en arrière.

<a id="test-your-zec-payment-flow"></a>

## Tester un paiement

Créez une petite facture dans **ZEC** et payez-la depuis un portefeuille différent. Vérifiez le montant et l’adresse, le paiement affiché dans le portefeuille de réception et l’état final de la facture BTCPay.

Avec une politique de paiement confirmé, une facture passe normalement de **Nouveau** à **En cours de traitement** lorsqu’un paiement est détecté, puis à **Réglé** lorsque le seuil de confirmation requis est atteint. Une animation visuelle de paiement ne remplace pas la vérification de l’état de la facture. Si le règlement sans confirmation est activé, **Réglé** ne prouve pas à lui seul l’inclusion dans un bloc.

Avant de connecter les commandes clients, vérifiez également comment votre intégration gère une facture expirée, un paiement partiel et des notifications en double. Faites correspondre la commande à sa facture et vérifiez les exceptions de paiement avant l’exécution. Consultez la [documentation des factures BTCPay](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Connecter votre site web

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### API Greenfield

Créez une clé API limitée à la boutique, capable de créer et de consulter les factures. Conservez-la sur votre backend. Ne la placez pas dans du JavaScript de navigateur ni sur une page publique. N’ajoutez d’autres autorisations que lorsque l’intégration en a besoin.

<a id="example-creating-an-invoice-via-api"></a>

Envoyez une demande de facture à :

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

Par exemple :

```json
{
  "amount": "0.01",
  "currency": "ZEC",
  "metadata": {
    "orderId": "order-123"
  },
  "checkout": {
    "paymentMethods": ["ZEC-CHAIN"]
  }
}
```

`ZEC-CHAIN` est l’identifiant de méthode de paiement du plugin. La réponse comprend **`id`** et **`checkoutLink`**. Enregistrez l’identifiant de facture avec la commande et envoyez le client vers ce lien de paiement. Créez une nouvelle facture pour chaque nouvelle commande ; n’utilisez pas une facture terminée ou expirée comme bouton de paiement permanent. Consultez l’[API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Notifications de paiement

Ajoutez un webhook dans les paramètres de la boutique afin que votre backend reçoive les événements de facture. Une intégration fiable par interrogation peut également lire l’état de la facture via l’API.

Pour une intégration par webhook :

- Vérifiez l’en-tête `BTCPay-Sig` à l’aide du secret du webhook et de `HMAC-SHA256` du corps de la demande d’origine.
- Gérez les livraisons répétées sans exécuter une commande deux fois.
- Utilisez `InvoiceSettled` et vérifiez la facture, la commande attendue, le montant, la devise et les exceptions de paiement avant l’exécution. Un événement de détection seul est insuffisant.
- Gardez le traitement des paiements indépendant de la redirection du navigateur ; le client peut fermer la page de paiement.

Le [guide d’intégration Greenfield](https://docs.btcpayserver.org/Developers/api/) couvre les événements de facture et la gestion des webhooks.

<a id="cms-integration"></a>

### WooCommerce

Utilisez l’intégration maintenue **BTCPay Server pour WooCommerce V2**. Dans WordPress, ouvrez **WooCommerce → Paramètres → Paramètres BTCPay** et suivez son assistant de connexion. Le flux d’autorisation crée la clé API et le webhook requis par l’intégration. Activez ensuite la passerelle dans **WooCommerce → Paramètres → Paiements**.

Activez ZEC dans la boutique BTCPay connectée, puis passez une commande test et vérifiez que le paiement modifie l’état de la commande WooCommerce comme prévu. Suivez le [guide officiel WooCommerce V2](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Boutons et boutiques simples

Pour un site web statique ou une page de dons, utilisez le **bouton de paiement** généré par BTCPay ou une application **point de vente**. Ils créent des factures pour les paiements. Pour un bouton, ouvrez **Plugins → Bouton de paiement**, activez la création publique de factures pour la boutique comme indiqué, puis copiez le formulaire généré. Testez le bouton ou le lien de l’application avec ZEC activé dans la boutique.

Un lien `/i/{invoiceId}` ordinaire appartient à une seule facture. Il peut être envoyé à ce client pour ce paiement, mais il ne constitue pas un paiement réutilisable pour chaque visiteur. Consultez [Bouton de paiement](https://docs.btcpayserver.org/Apps/#payment-button) et [Point de vente](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Héberger chez vous

BTCPay peut fonctionner sur un serveur domestique s’il reste disponible lorsque les clients paient. Un Tunnel Cloudflare peut rendre l’interface web accessible sans redirection de port entrant. Suivez les [instructions du Tunnel Cloudflare de BTCPay](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) pour un déploiement correspondant à la pile Docker.

Pour un tunnel géré manuellement, `cloudflared tunnel login` crée un certificat de compte ; `cloudflared tunnel create` crée le fichier d’identifiants `<UUID>.json` du tunnel. Utilisez le chemin réel de ce fichier dans la configuration et créez explicitement la route DNS. Il s’agit d’identifiants et d’étapes distincts ; consultez le Cloudflareguide de tunnel local de [](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare devient un intermédiaire pour le trafic HTTPS du site web. Un tunnel peut masquer l’adresse d’origine aux visiteurs ordinaires, mais il ne rend pas le paiement anonyme pour Cloudflare. Exposez l’interface web BTCPay via le tunnel, et non le point de terminaison Zkool GraphQL ou l’interface RPC du nœud.

<a id="conclusion"></a>
<a id="resources"></a>

## Documentation

- [Version 2.0.0 du plugin Zcash](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Configuration et migration du plugin](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Déploiement officiel de BTCPay Docker](https://github.com/btcpayserver/btcpayserver-docker)
- [Fragment Zcash Docker actuel](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Référence de l’API Greenfield](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [Sauvegarde et restauration de BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/)
