<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Payment_Processors.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Payment Processors

Ways to accept ZEC as a merchant, compared side by side. Every entry was checked against the provider's own site and API on **29 July 2026**, apart from Zcash Payment Service, added on **1 November 2026**, and PetraPay, added on **9 December 2026**.

Support for privacy assets changes often, so each row carries its own verified date. If you are reading this months later, check the provider's site before you integrate.

<div class="processor-table">

| Processor | Custody | Shielded ZEC | Self-host | Merchant fee | Regions / KYC | Verified |
|:--|:--|:--|:--|:--|:--|:--|
| [CipherPay](https://www.cipherpay.app) | Non-custodial | Yes, Orchard via Unified Addresses | Yes, open source | 1% per payment, free if self-hosted | No KYC, regions not stated | 2026-07-29 |
| [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) | Non-custodial, view key only | Yes, shielded only (Sapling, Orchard, UA) | Yes, open source | None, you pay network fees only | Global, no KYC | 2026-07-29 |
| [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service) | Non-custodial, incoming view key only | Yes, shielded only (Sapling and Orchard) | Yes, self-hosted only, open source | None, you pay network fees only | No account, no KYC | 2026-11-01 |
| [PetraPay](https://www.petrapay.xyz) | Non-custodial | Yes, Orchard only, fresh address per payment | Yes, open source (MIT) | No merchant fee, customer's quote includes swap fees | No account, no KYC | 2026-12-09 |
| [ZGo](https://zgo.cash/) | Non-custodial | Yes, Sapling and Orchard | No, hosted service | Prepaid session, price not published | No KYC stated, regions not stated | 2026-07-29 |
| [Flexa](https://flexa.co/) | Customer self-custody, merchant settles in fiat | Customer spends shielded, receiving side not documented | No | 1% per payment | US and 37 SEPA countries, ZEC in EU unconfirmed | 2026-07-29 |
| [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) | Non-custodial by default | No, transparent address only | No | 0.5%, or 1% with conversion | Global except where prohibited, no KYC to start | 2026-07-29 |
| Plisio — payments suspended, site unreachable | Custodial, despite marketing | Not documented | No | 0.5% API, 1.5% white label | No KYC to receive | 2026-07-29 |
| [Binance Pay](https://pay.binance.com/en) | Custodial, off-chain | No, shielded deposits rejected | No | Free wallet to wallet, 0.8% payouts | Geo-restricted, ZEC delisted in FR, ES, IT, PL | 2026-07-29 |

</div>

### What the columns mean

**Custody** is whether the processor holds your ZEC. Non-custodial means it goes to a wallet you control.

**Shielded ZEC** is whether you can be paid into the shielded pool. Transparent only means the amount and addresses are public on the blockchain.

**Self-host** is whether you can run the software yourself, with no company in the middle.

**Merchant fee** excludes Zcash network fees, which someone pays in every case.

Where a provider does not publish something, the entry says "not stated" or "not documented" rather than guessing. That is not the same as "no".

### Which one to pick

For the most privacy and control, use **BTCPay Server**, a self-hosted **CipherPay**, or **Zcash Payment Service** if you can add a little code to your site. All three are shielded, open source, and hold no funds for you.

For taking payments in a shop rather than online, use **Flexa**.

For a hosted gateway where transparent payments are acceptable, use **NOWPayments**. **Plisio** has suspended payments and its site no longer resolves (see the dated notice in its entry below), so don't pick it.

One caveat worth repeating: a transparent-only processor publishes every payment amount and address on the blockchain. And with any hosted non-custodial processor you hand over your viewing key, so the company can see your payments even though it cannot spend them. Self-hosting is the only way to avoid that.

<div class="processor-note">

**ZGo service warning, 29 July 2026.** The ZGo backend at api.zgo.cash returned HTTP 503 on every endpoint while this page was being checked. The project is not abandoned and its maintainer was active in the community this month, but confirm the service is running before you rely on it.

</div>

---

## [CipherPay](https://www.cipherpay.app) <img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" class="processor-logo" />
- **Support Type**: Shielded (Orchard, via Unified Addresses)
- **Description**: Accept Zcash in minutes, Non-custodial, Zero buyer data, No middleman.
- **URL**: [CipherPay](https://www.cipherpay.app)
<img src="/content-images/cipherpay-mark.png" alt="CipherPay logo" width="200" hidden />

You give CipherPay a view-only key, so payments go straight to your own wallet and it never holds funds. It uses a fresh address for every invoice.

Orchard only. There is no Sapling or transparent support, even though the repository README mentions Sapling.

It costs 1% per payment, and nothing at all if you run it yourself. The whole thing is open source, as a Rust binary with SQLite or as a Docker image. There is no KYC, and buyers do not need an account.

Integrations cover Shopify, WooCommerce, a REST API, hosted checkout, payment links, and in-person QR.

Two things to weigh. It launched in February 2026 and has no published security audit. And on the hosted tier the operator holds your viewing key, so it can see your payments. Self-hosting removes that. Shielded payments are also final, so a refund needs the buyer to give you an address.

**Last verified:** 2026-07-29

---

## [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin) <img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" class="processor-logo" />
- **Support Type**: Shielded only (Sapling, Orchard, Unified Address)
- **Description**: BTCPay Server is an open-source, self-hosted cryptocurrency payment processor.
- **URL**: [BTCPay Server](https://github.com/btcpay-zcash/btcpayserver-zcash-plugin)
<img src="/content-images/btcpay-mark.png" alt="BTCPay Server logo" width="200" hidden />

The strongest option on custody. Its wallet backend is view-only and holds no seed or secret key, so even a compromised server cannot spend your money.

Shielded only, covering Sapling, Orchard and Unified Addresses. There is no transparent fallback, so do not plan around one.

To install it you need the btcpay-zcash Docker fork on the feat/zec branch, plus a viewing key exported from a wallet such as Zkool or Zingo. By default it talks to a remote lightwalletd, or you can run Zebra and lightwalletd yourself.

One limitation to know about: the plugin uses a single Zcash wallet for every store on an instance, so do not run it on a shared server. Per-store wallets are being worked on.

There is no fee to the software itself. You pay Zcash network fees and whatever your hosting costs.

**Last verified:** 2026-07-29

---

## [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)
- **Support Type**: Shielded only (Sapling and Orchard)
- **Description**: A free, self-hosted Zcash payment processor for online merchants, run as a Docker container or embedded as a Rust crate.
- **URL**: [Zcash Payment Service](https://github.com/nerdcash/zcash-payment-service)

A free, open-source (MIT) processor built by Andrew Arnott, who already uses it for real payments in his own app.

It only ever holds an incoming viewing key (a UIVK). It can see payments arrive but cannot spend them, so even a compromised server cannot move your funds. The key stays on your own server, so no company sees your payments either.

Every checkout gets a fresh unified address with Sapling and Orchard receivers and no transparent one. Payments go straight to your own wallet.

There is no fee, no account and no usage meter. You pay Zcash network fees and your hosting.

It is self-hosted only: one Docker container, or a Rust crate inside an app you already run. It reads the chain from a lightwalletd server you choose, so you do not need a full node.

Setting it up takes code, not a plugin. Your site asks the service for a payment address and QR code at checkout, and the service tells your site when the money arrives through signed webhooks. There is an npm client for JavaScript and TypeScript backends, and an open-source [demo store](https://github.com/nerdcash/zcash-payment-demo-store) to copy from. There is no Shopify or WooCommerce plugin, so you need control of your site's code, or a developer who has it.

Things to weigh. It is new: the repository started in June 2026, the npm client is at version 0.1, there are no tagged releases yet, and there is no published security audit. Its API has no login of its own, so keep it on a private network and never open it to the internet. And as with any shielded payment, a refund needs the buyer to give you an address.

**Last verified:** 2026-11-01

---

## [PetraPay](https://www.petrapay.xyz)
- **Support Type**: Shielded only (Orchard)
- **Description**: A non-custodial payment gateway where customers pay in any of 190+ tokens and the merchant receives shielded ZEC.
- **URL**: [PetraPay](https://www.petrapay.xyz)

Customers pay with USDC, ETH, SOL, BTC or another token, and a NEAR Intents swap delivers shielded ZEC to your own wallet. Customers can also pay shielded ZEC directly with a ZIP-321 QR. PetraPay says it never holds funds or keys, and its docs and open-source (MIT) code back that up.

You give it a pool of unified addresses from your wallet, and each invoice or checkout takes a fresh one. It never asks for a viewing key. It only accepts addresses with an Orchard receiver and rejects Sapling-only and transparent ones.

You can sell with invoices, reusable payment links, a hosted checkout, a "Pay with PetraPay" npm button, a REST API with signed webhooks, or an Android point-of-sale app with receipt printing. Accounts are keys derived from a 12-word phrase kept in the browser, so there is no email, password or KYC. You can also run your own instance.

The merchant receives the exact checkout amount. Swap and network fees are built into the quote the customer sees, and a hosted instance may add a platform fee that is shown in that quote.

Things to weigh. It is new: the repository started in September 2026 and the npm package is at version 0.1.0. The swap leg is public on the payer's own chain and on the NEAR Intents explorer, but the single-use shielded recipient keeps your payments from being linked to each other. Its README says Orchard settlement was checked with live quotes but not yet with a funded end-to-end payment. There is no published security audit. And as with any shielded payment, a refund needs the buyer to give you an address.

**Last verified:** 2026-12-09

---

## [ZGo](https://zgo.cash/) <img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" class="processor-logo" />
- **Support Type**: Shielded (Sapling and Orchard)
- **Description**: ZGo is an electronic payment platform that goes directly from your customer to you, with no third parties involved.
- **URL**: [ZGo](https://zgo.cash/)
<img src="/content-images/zgo-prp2-497679039b.webp" alt="ZGo logo" width="200" hidden />

A till you run in a browser, so a laptop, tablet or phone becomes the checkout. There is also a WooCommerce plugin and a REST API. It was built by Vergara Technologies and funded by Zcash Community Grants, including the move from zcashd to Zebra.

Funds go from the customer straight to your wallet, with nobody in between.

Shielded, covering Sapling and Orchard through Unified Addresses, and it follows ZIP 321. No current source says it handles transparent addresses, so this page no longer claims that it does.

You cannot really self-host it. ZGo runs the Zcash infrastructure for you and publishes no deployment guide. The source is public on the maintainer's own Git server, though the GitLab copy people usually find is a stale 2022 mirror.

It is not free either. ZGo sells prepaid sessions and needs a Pro session for WooCommerce, but the pricing page is currently unreachable, so no figure is quoted here.

**Last verified:** 2026-07-29

---

## [Flexa](https://flexa.co/) <img src="/content-images/flexa-mark.png" alt="Flexa logo" class="processor-logo" />
- **Support Type**: Customer spends shielded, receiving side not documented
- **Description**: Flexa is a payments network that lets customers spend digital assets, including Zcash, at retail locations from a self-custody wallet.
- **URL**: [Flexa](https://flexa.co/)
<img src="/content-images/flexa-mark.png" alt="Flexa logo" width="200" hidden />

Flexa is not a checkout gateway, so it is not a swap for the others here. The customer opens a Flexa-enabled wallet such as Zodl, shows a one-time code, and the shop scans it. There is no ZEC invoice and no e-commerce plugin.

The customer keeps their own coins until the moment they pay. You as the merchant never receive ZEC. Flexa settles with you in the currency you choose, so the crypto side is handled by them.

Flexa's own announcement describes the Zcash integration as paying with shielded ZEC. What address type Flexa receives to is not published anywhere.

The fee is 1% per payment, with conversion and custody included at no extra cost.

It works in the United States and, since July 2026, in 37 SEPA countries and territories. Whether ZEC in particular can be spent in Europe is not stated.

**Last verified:** 2026-07-29

---

## [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments) <img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" class="processor-logo processor-logo-wide" />
- **Support Type**: Transparent only
- **Description**: NOWPayments is a crypto payment gateway that enables merchants to accept Zcash payments and donations easily.
- **URL**: [NOWPayments](https://nowpayments.io/supported-coins/zcash-payments)
<img src="/content-images/nowpayments-wordmark.png" alt="NOWPayments logo" width="200" hidden />

No shielded support. Their documentation tells you to set a transparent address for Zcash, and ZEC is the only coin they single out that way. Every payment you receive is public on the blockchain.

Non-custodial by default. Their FAQ says they do not store funds and never hold private keys. There is an optional custody balance, so check your account settings if you need to be sure.

Fees are 0.5% for a straight payment, or 1% for multi-currency, fixed-rate, or "fee paid by user" payments, with network fees on top.

Available globally except where the law prohibits it. You do not need KYC to start accepting crypto, only to withdraw fiat.

**Last verified:** 2026-07-29

---

## Plisio <img src="/content-images/plisio-wordmark.png" alt="Plisio logo" class="processor-logo processor-logo-wide" />

> **Site unreachable — checked 16 December 2026.** plisio.net no longer resolves in DNS, so the links to it have been removed from this page. When the site was last checked, on 12 November 2026, its homepage said incoming and outgoing payments were temporarily suspended while restoration work was underway. Do not send funds to Plisio unless the provider is reachable again and confirms that payments have resumed. The fee, custody and address-support details below were last reviewed on 29 July 2026 and have not been reverified.

- **Support Type**: Transparent (not documented)
- **Description**: Plisio is a cryptocurrency payment gateway that has listed Zcash support. Payment processing was suspended and the site is currently unreachable; see the dated notice above.
- **URL**: plisio.net (currently unreachable)
<img src="/content-images/plisio-wordmark.png" alt="Plisio logo" width="200" hidden />

Treat it as custodial. Plisio's marketing calls it non-custodial, but its own help pages describe balances held on the platform, cold storage and a withdrawal process. The non-custodial claim could not be confirmed.

Plisio never says which Zcash address types it uses, so assume transparent until someone confirms otherwise.

The wallet is free, the gateway and API cost 0.5%, and White Label is 1.5%. White Label is a rebrand of their hosted service, not self-hosting.

You do not need KYC to receive payments, and no list of restricted countries is published.

**Last verified:** 2026-07-29

---

## [Binance Pay](https://pay.binance.com/en) <img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" class="processor-logo" />
- **Support Type**: Transparent only, shielded deposits rejected
- **Description**: Binance Pay is a cryptocurrency payment platform that supports Zcash payments.
- **URL**: [Binance Pay](https://pay.binance.com/en)
<img src="/content-images/binancepay-mark.png" alt="Binance Pay logo" width="200" hidden />

Binance turns away ZEC sent from shielded addresses. That rejection is the reason TEX addresses were created.

It is fully custodial. Payments move off-chain between Binance Pay wallets, and you need a verified Binance account.

Wallet-to-wallet transfers are free, merchant payouts cost 0.8% capped at 5 USD, and Mini Program merchants pay 1%.

Check availability where you are before depending on it. Binance Pay is not offered in some countries and industries, ZEC has been delisted for users in France, Spain, Italy and Poland since 2023, and service in the EEA has been disrupted under MiCA.

**Last verified:** 2026-07-29

---

### No longer accepting ZEC

Both of these were listed here before. Each provider's own live currency list was checked on 29 July 2026 and Zcash is gone from both.

**CoinPayments** does not list ZEC in its v2 coin list, its legacy list, or its live currencies API, and its Zcash article now redirects to the homepage.

**CoinGate** does not list ZEC on its supported currencies page or in its public API. No delisting was announced, so the reason and date are unknown.

If either brings Zcash back, add it again with a fresh verified date.

### Keeping this page accurate

Privacy coin support moves around, so this page is only as good as its last check. When you review it:

1. Check the provider's own currency list or API. Third-party lists were out of date for both of the processors removed above.
2. Check which Zcash address types are supported. "Supports Zcash" usually means transparent addresses only.
3. Update the verified date in the table and in that provider's section.
