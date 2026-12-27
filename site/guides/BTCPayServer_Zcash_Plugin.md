<a href="https://github.com/zechub/zechub/edit/main/site/guides/BTCPayServer_Zcash_Plugin.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# BTCPay Server with Zcash Support: Full Installation and Integration Guide

BTCPay Server lets a merchant create invoices and accept ZEC directly into a wallet they control. The Zcash plugin connects each store to a separate receiving account through a viewing key, so the payment server can detect payments without holding the keys needed to spend them.

This guide covers **Zcash plugin 2.0.0**, released on **30 November 2026**, and the official Docker deployment. Version 2.0 adds multiple store wallets, a Zkool GraphQL backend, and mempool notifications. Its declared minimum BTCPay Server version is **2.3.7**. See the [release notes](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) and [plugin requirements](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/ZCashPlugin.cs).

> Already accepting ZEC with an older plugin? Read [Upgrading an existing store](#upgrading-an-existing-store) before changing the plugin or wallet service. The old global wallet is not automatically converted into independent store wallets.

<a id="table-of-contents"></a>

## Contents

- [Privacy and control of funds](#privacy-and-control-of-funds)
- [Installing BTCPay Server with Zcash](#installing-btcpay-server-with-zcash)
- [Choosing a lightwalletd connection](#choosing-a-lightwalletd-connection)
- [Connecting a store wallet](#connecting-a-store-wallet)
- [Upgrading an existing store](#upgrading-an-existing-store)
- [Testing a payment](#testing-a-payment)
- [Connecting your website](#connecting-your-website)
- [Hosting at home](#hosting-at-home)
- [Documentation](#documentation)

<a id="why-use-btcpay-server-with-zcash"></a>

## Privacy and control of funds

A fully shielded Zcash payment hides the sender, recipient, and transferred amount from public blockchain observers. The transaction still exists on the blockchain, and information such as its fee remains public. A payment involving a transparent address exposes information on that transparent side. See [Anatomy of a Zcash transaction](https://zodl.com/anatomy-of-zcash/).

Shielding does not remove the information a customer gives a shop. The merchant still knows the order and payment details; the checkout server and any services handling its web traffic also have their own visibility. Protect customer records as well as payment data.

<a id="how-btcpay-server-works"></a>

In plugin 2.0, the payment path is:

1. Your website asks BTCPay Server to create an invoice.
2. The plugin requests a receiving address from the store's watch-only Zkool account.
3. Zkool scans Zcash data supplied by a public or self-hosted `lightwalletd` service.
4. BTCPay tracks the payment and updates the invoice according to its confirmation settings.
5. Your website receives a notification or checks the invoice through the API.

<a id="where-are-funds-stored-who-controls-the-private-keys"></a>

Keep the spending wallet and its seed phrase separate from the server. Import only the **Unified Full Viewing Key (UFVK)** into BTCPay. A viewing key reveals wallet information but cannot authorize spending. It is still sensitive: someone who obtains it can inspect the activity it covers.

Each store needs its own distinct Zcash account. Multiple stores can share the host's Zkool service, but the host administrator can see their payment information. This is separation between store accounts within a shared service, not secrecy from the server operator. The [plugin README](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration) describes this arrangement.

Keeping spending keys off the server protects existing funds from being spent with a stolen viewing key. It does not make a compromised checkout harmless: an attacker controlling the website could replace the address shown to future customers.

<a id="how-to-set-up-btcpay-server-for-accepting-zcash"></a>
<a id="deploying-btcpay-server-with-zcash-support"></a>
<a id="preparing-your-server"></a>

## Installing BTCPay Server with Zcash

### Prepare the host

Use a supported Linux host, administrative shell access, a domain, and persistent storage for BTCPay's database and wallet data. Use a current BTCPay release compatible with the plugin. For the public HTTPS setup below, point the domain at the host and follow BTCPay's port and firewall requirements. Follow the [official Docker deployment instructions](https://docs.btcpayserver.org/Docker/installation/) for operating-system prerequisites and installation of Docker.

The default Zcash configuration uses a public `lightwalletd` service and does not download a full Zcash node. Running your own Zebra node needs substantially more memory and disk space; use the current [Zebra requirements](https://zebra.zfnd.org/user/requirements.html) when sizing that host.

### Install a new server

Run the following in the administrative shell described by the BTCPay Docker instructions. Replace `btcpay.example.com` with your domain:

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

This example enables ZEC. To accept Bitcoin too, run `export BTCPAYGEN_CRYPTO2="btc"` before running setup and budget for the additional node. On an existing installation, preserve its enabled currencies and other settings; add ZEC in an unused `BTCPAYGEN_CRYPTO` slot.

Use the **official `btcpayserver/btcpayserver-docker` repository**. Its current [Zcash fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml) runs Zkool GraphQL. Older instructions that use the `btcpay-zcash` fork's `feat/zec` branch describe the previous wallet backend.

> **Check the Zkool version before you take payments.** As of 26 December 2026 the official fragment pins `hhanh00/zkool-graphql:6.37.0`, which predates NU8 (block 3,685,000, 17 December 2026). The wallet keeps running but can miss payments made after that block ([plugin issue #27](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/issues/27)). Until the official fragment moves to 6.40.1 or later, use [your own copy with 6.42.0](#use-a-newer-zkool-image).

Open your HTTPS address and register the first account promptly; it becomes the server administrator. Create a store, then open **Plugins → Plugin Directory** and install **Zcash**. Confirm that the selected package is **2.0.0**, as listed in the [plugin directory entry](https://plugin-builder.btcpayserver.org/public/plugins/zcash-plugin), and restart BTCPay when prompted. Check the result under **Plugins → Installed Plugins**.

### Check the wallet service

The current Docker fragment provides these BTCPay settings:

```text
BTCPAY_ZEC_WALLET_BACKEND_TYPE=ZkoolGraphQL
BTCPAY_ZEC_WALLET_GRAPHQL_URI=http://zkool_graphql:8000/graphql
```

The GraphQL endpoint is a wallet-management service, not a public checkout endpoint. The default fragment permits unauthenticated access inside the Docker network and does not publish port 8000 to the host. Keep access limited to trusted services. Use a dedicated receiving database; do not attach a spending-wallet service.

For a separately managed, JWT-authenticated Zkool service, the plugin supports `BTCPAY_ZEC_WALLET_GRAPHQL_TOKEN`. Protect the connection and manage token expiry as described in the [configuration reference](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#configuration).

## Choosing a lightwalletd connection

### Use the default public service

The standard `zcash` fragment starts Zkool with `--lwd-url https://zec.rocks:443`. The endpoint needs no change, but check the Zkool version as described above. Availability and synchronization depend on that service as well as your own host.

### Use a newer Zkool image

On a server that is already running, [back up BTCPay](https://docs.btcpayserver.org/Docker/backup-restore/) first, including the `zec_graphql_wallet` Docker volume. These steps are for the standard `zcash` fragment: on `zcash-fullnode` they would move the wallet from your own node to `zec.rocks`.

Make a custom copy of the fragment with the newer image. If you already have a `zcash-external.custom.yml` with your own endpoint, skip the `cp` command, because it would overwrite that file:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
sed -i 's#hhanh00/zkool-graphql:6.37.0#hhanh00/zkool-graphql:6.42.0#' \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
grep zkool-graphql docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

The `grep` line should show `6.42.0`. Then select the copy:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

If you already use other optional fragments, keep them in both lists.

Plugin 2.0.0 is tested upstream with Zkool 6.37.0. In a test with an empty wallet, BTCPay kept the account and created new invoices with 6.42.0. No payment was tested, so [test a payment](#testing-a-payment) yourself before you reopen checkout.

Let the wallet sync, then check ZEC invoices created since 17 December. In tests with Zkool on its own, 6.41.0 found the missed payments in the existing wallet data. Don't assume BTCPay will settle an invoice that has already expired: compare those orders with the receiving wallet by hand.

The copy stays on 6.42.0 until you edit it; `btcpay-update.sh` doesn't change it. If you use your own endpoint, keep the copy and update its image yourself. Otherwise, once the official fragment has 6.42.0 or later, go back to it. If you use no other optional fragments, run this in the same directory:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS=""
export BTCPAYGEN_ADDITIONAL_FRAGMENTS=""
. ./btcpay-setup.sh -i
```

If you do use others, take only `zcash` out of the first list and `zcash-external.custom` out of the second.

<a id="connecting-to-an-external-lightwalletd-node"></a>

### Connect to another service

Copy the current Zcash fragment before customizing it. If you already made this copy for the newer Zkool image, skip this step, because it would bring back the old version:

```bash
cd ~/BTCPayServer/btcpayserver-docker
cp docker-compose-generator/docker-fragments/zcash.yml \
   docker-compose-generator/docker-fragments/zcash-external.custom.yml
```

In `zcash-external.custom.yml`, change the URL immediately after `--lwd-url` to your chosen `lightwalletd` endpoint. Keep the Zkool service, volumes, and BTCPay GraphQL settings in the file. Use TLS for a connection over a public network.

For an otherwise uncustomized deployment, select it with:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash;zcash-fullnode"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-external.custom"
. ./btcpay-setup.sh -i
```

If you already use other optional fragments, retain them in the semicolon-separated lists and remove conflicting Zcash selections. A `.env` entry named `ZCASH_LIGHTWALLETD` does not change the endpoint in the current fragment.

<a id="running-your-own-zcash-full-node"></a>

### Run your own node

The official deployment also includes a [Zcash full-node fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash-fullnode.yml) containing Zebra, `lightwalletd`, and Zkool. As of 26 December 2026 it pins Zebra 7.1.0, lightwalletd 0.6.3 and Zkool 6.37.0, all older than NU8, so it can't follow Mainnet as it is. NU8 needs Zebra 8.0.0, lightwalletd 0.7.0 and Zkool 6.40.1 or later. Review its images, resource requirements, and configuration before enabling it. In a configuration without other optional fragments, select it with:

```bash
export BTCPAYGEN_EXCLUDE_FRAGMENTS="zcash"
export BTCPAYGEN_ADDITIONAL_FRAGMENTS="zcash-fullnode"
. ./btcpay-setup.sh -i
```

Retain unrelated fragment selections on an existing host. Wait for both the node and the receiving wallet to synchronize before accepting payments. Keep the node RPC, `lightwalletd`, and wallet-management interfaces private; the bundled local connection is unencrypted. If you expose `lightwalletd` beyond the trusted host network, follow its [production guidance](https://github.com/zcash/lightwalletd#production-usage).

<a id="configuring-the-zcash-plugin-in-the-btcpay-server-web-interface"></a>

## Connecting a store wallet

1. In your spending wallet, create a distinct receiving account for this store and back up its recovery information. Use a wallet that can export a **UFVK** for that account.
2. Select the correct store in BTCPay, then open **Wallets → ZEC**. Importing the key requires permission to modify the store.
3. Paste the UFVK. A mainnet UFVK begins with `uview1`. Do not enter a seed phrase, spending key, ordinary payment address, or legacy standalone Sapling viewing key.
4. If you supply **Birth Height**, use a block height at or before the account's first activity. For a freshly created account, record the chain height before receiving its first payment. For an existing account, use its original birthday or an earlier height so earlier payments are included in the scan.
5. Click **Add account** to import the key. Once the receiving account is shown, select **Enabled**, choose the confirmation policy, and click **Save**. Wait for synchronization before issuing customer invoices.

For example, in Zkool, open the store's account, choose **Backup** from the account menu, and select **Full** on the **Viewing Keys** page. Copy the unified full viewing key, not the incoming-only key. See [Zkool's key export instructions](https://hhanh00.github.io/zkool2/recipe/account.html#show-keys).

The plugin checks that the receiving account belongs to this store and rejects overlapping receiving keys already assigned elsewhere. Use distinct accounts for independent stores. See the [wallet setup implementation](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/blob/v2.0.0/Plugins/ZCash/Controllers/ZcashLikeStoreController.cs).

Version 2.0 can detect payments before they are mined. Its ZEC settings include a **Zero Confirmation** option, confirmed-payment options, and a custom confirmation threshold. For a setup that waits for mining, select **At Least One** or a higher threshold. Zero-confirmation settlement means accepting a payment before inclusion in a block; enable it only when that matches your fulfilment policy.

## Upgrading an existing store

The [2.0.0 release notes](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0) instruct existing operators to disable ZEC payments, let existing invoices expire, and switch to a new wallet and viewing key. The [migration documentation](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0#upgrading-to-20) distinguishes legacy `walletd` installations from stores already using Zkool.

For a legacy installation:

1. Stop creating new ZEC invoices. Let outstanding invoices finish or expire and reconcile their payments.
2. Back up the BTCPay PostgreSQL database and matching wallet data together. Keep the old wallet and its spending-key backup available for late payments. Test the upgrade on a restored copy.
3. Update the plugin to **2.0.0** and run `btcpay-update.sh` in the official Docker deployment to obtain the new wallet fragment. If you use a custom fragment, update that configuration too. If the fragment still pins Zkool 6.37.0, [switch to a newer image](#use-a-newer-zkool-image).
4. Create a fresh receiving account. If reusing an existing BTCPay store, clear its old ZEC configuration as described below before importing the new UFVK under **Wallets → ZEC**.
5. Test a new invoice, then issue replacement invoices for unpaid orders and reopen ZEC checkout.

To reuse a store that still has the old ZEC configuration, the documented Greenfield operation is `DELETE /api/v1/stores/{storeId}/payment-methods/ZEC-CHAIN`. Use it after completing the cutover preparations, then import the new key. It removes the store's payment-method setting while preserving invoice history. This is a migration action, not a normal installation step.

A payment sent to an old address still reaches the previous wallet. Reconcile it there; upgrading the plugin does not redirect old addresses or transfer funds.

For stores already using a prerelease Zkool backend, follow the README's separate instructions: preserve the receiving database and the store/account identity. Verified imports can retain their addresses, while an old account number and label alone are insufficient to prove that the account was imported as watch-only. Restore the matching database, wallet data, and plugin together if you roll back.

<a id="test-your-zec-payment-flow"></a>

## Testing a payment

Create a small invoice in **ZEC** and pay it from a different wallet. Check the amount and address, the payment shown in the receiving wallet, and the final BTCPay invoice state.

With a confirmed-payment policy, an invoice normally moves from **New** to **Processing** when payment is detected, then to **Settled** when the required confirmation threshold is reached. A visual checkout animation is not a substitute for checking the invoice state. If zero-confirmation settlement is enabled, **Settled** does not itself prove inclusion in a block.

Before connecting customer orders, also check how your integration handles an expired invoice, a partial payment, and duplicate notifications. Match the order to its invoice and check payment exceptions before fulfilment. See the [BTCPay invoice documentation](https://docs.btcpayserver.org/Users/invoices/).

<a id="integrating-btcpay-server-with-your-website"></a>

## Connecting your website

<a id="api-integration"></a>
<a id="generating-an-api-key"></a>

### Greenfield API

Create a store-scoped API key that can create and view invoices. Keep it on your backend. Do not put it into browser JavaScript or a public page. Add other permissions only when the integration needs them.

<a id="example-creating-an-invoice-via-api"></a>

Send an invoice request to:

```http
POST /api/v1/stores/{storeId}/invoices
Authorization: token {apiKey}
Content-Type: application/json
```

For example:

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

`ZEC-CHAIN` is the plugin's payment-method identifier. The response includes **`id`** and **`checkoutLink`**. Save the invoice ID against the order and send the customer to that checkout link. Create a new invoice for each new order; do not use one completed or expired invoice as a permanent payment button. See the [Greenfield API](https://docs.btcpayserver.org/API/Greenfield/v1/#operation/Invoices_CreateInvoice).

<a id="setting-up-a-webhook-optional"></a>

### Payment notifications

Add a webhook in the store settings so your backend receives invoice events. A reliable polling integration can also read invoice status through the API.

For a webhook integration:

- Verify the `BTCPay-Sig` header using the webhook secret and `HMAC-SHA256` of the original request body.
- Handle repeated deliveries without fulfilling an order twice.
- Use `InvoiceSettled` and verify the invoice, expected order, amount, currency, and payment exceptions before fulfilment. A detection event alone is insufficient.
- Keep payment processing independent of the browser redirect; the customer may close the checkout page.

The [Greenfield integration guide](https://docs.btcpayserver.org/Developers/api/) covers invoice events and webhook handling.

<a id="cms-integration"></a>

### WooCommerce

Use the maintained **BTCPay Server for WooCommerce V2** integration. In WordPress, open **WooCommerce → Settings → BTCPay Settings** and follow its connection wizard. The authorization flow creates the API key and webhook required by the integration. Then enable the gateway under **WooCommerce → Settings → Payments**.

Enable ZEC in the connected BTCPay store, then place a test order and verify that the payment changes the WooCommerce order status as intended. Follow the [official WooCommerce V2 guide](https://docs.btcpayserver.org/WooCommerce/).

<a id="payment-button-or-iframe-no-cms-or-api-needed"></a>

### Buttons and simple shops

For a static website or a donation page, use BTCPay's generated **Pay Button** or a **Point of Sale** app. These create invoices for payments. For a button, open **Plugins → Pay Button**, enable public invoice creation for the store as instructed, and copy the generated form. Test the button or app link with ZEC enabled in the store.

An ordinary `/i/{invoiceId}` link belongs to one invoice. It can be sent to that customer for that payment, but it is not a reusable checkout for every visitor. See [Payment Button](https://docs.btcpayserver.org/Apps/#payment-button) and [Point of Sale](https://docs.btcpayserver.org/Apps/#point-of-sale-app).

<a id="hosting-btcpay-server-at-home-with-cloudflare-tunnel"></a>

## Hosting at home

BTCPay can run on a home server if it stays available when customers pay. A Cloudflare Tunnel can make the web interface reachable without inbound port forwarding. Follow the [BTCPay Cloudflare Tunnel instructions](https://docs.btcpayserver.org/Docker/cloudflare-tunnel/) for a deployment that matches the Docker stack.

For a manually managed tunnel, `cloudflared tunnel login` creates an account certificate; `cloudflared tunnel create` creates the tunnel's `<UUID>.json` credentials file. Use that actual file path in the configuration and create the DNS route explicitly. These are different credentials and steps; see Cloudflare's [local tunnel guide](https://developers.cloudflare.com/cloudflare-one/networks/connectors/cloudflare-tunnel/do-more-with-tunnels/local-management/create-local-tunnel/).

Cloudflare becomes an intermediary for the website's HTTPS traffic. A tunnel can conceal the origin address from ordinary visitors, but it does not make the checkout anonymous to Cloudflare. Expose the BTCPay web interface through the tunnel, not the Zkool GraphQL endpoint or node RPC.

<a id="conclusion"></a>
<a id="resources"></a>

## Documentation

- [Zcash plugin 2.0.0 release](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/releases/tag/v2.0.0)
- [Plugin configuration and migration](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin/tree/v2.0.0)
- [Official BTCPay Docker deployment](https://github.com/btcpayserver/btcpayserver-docker)
- [Current Zcash Docker fragment](https://github.com/btcpayserver/btcpayserver-docker/blob/master/docker-compose-generator/docker-fragments/zcash.yml)
- [Greenfield API reference](https://docs.btcpayserver.org/API/Greenfield/v1/)
- [BTCPay backup and restore](https://docs.btcpayserver.org/Docker/backup-restore/)
