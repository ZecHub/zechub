<a href="https://github.com/zechub/zechub/edit/main/site/guides/Shielded_Payment_Processing_Developer_Guide.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Reliable shielded Zcash payment processing: a developer's implementation guide

## TL;DR

- Give every invoice its own Orchard-only address from one account, and match payments on that address. Don't match on memos.
- Keep amounts as integer zatoshis. Work out an invoice's status from its payments on every sync instead of setting it by hand.
- Poll Zallet's `z_listtransactions`, not `z_listunspent`, and only act on what it says while the wallet reports itself synced.
- Wait for about 30 confirmations (12.5 minutes) on ordinary orders, the same wait wallets used before blocks got faster. Check young payments' block hashes against your own node so a reorg can't leave a payment counted that is no longer on chain.
- Expect partial, double, late and dropped payments. A shielded payment carries no sender address, so a refund needs an address from the customer.
- Zallet can't import an Orchard viewing key yet. [Set up a receiving account](#set-up-a-receiving-account) explains what to do instead.

This guide covers the part of a shop or app that turns "a customer sent ZEC" into "this order is paid": invoices, detection, confirmations, reorgs and the awkward cases real customers create. It is written for developers who run their own [Zebra](/zcash-tech/zebra-full-node) node and [Zallet](/zcash-tech/zallet) wallet. If you would rather not run any of that, [BTCPay Server's Zcash plugin](/guides/btcpayserver-zcash-plugin) or one of the [payment processors](/using-zcash/payment-processors) handles it for you.

Each rule below comes with working code from a small Node.js payment engine. It has no dependencies and ships with a test suite that plays out every scenario on this page: [companion code and tests](https://github.com/pearl-max468/zec-shielded-payments-example).

[Detecting shielded payments](/zcash-tech/detecting-shielded-payments) explains how a wallet finds payments on a chain where nothing can be indexed by address, and what that costs. This page starts where that one stops.

## What you are building

```text
customer wallet ──pays──▶ Zcash network
                               │
                        zebrad (node)   ◀── tip and block hashes, for reorg checks
                               │
                        zallet (wallet) ◀── invoice addresses, received payments
                               │  JSON-RPC over localhost
                        payment service ──  database: invoices, payments, events
                               │  signed webhooks
                           your shop
```

Three rules hold the design together:

1. **One address per invoice.** A payment to an invoice's address belongs to that invoice. No memo parsing, no matching on amounts.
2. **Status is derived, never assigned.** Each sync recomputes every open invoice from the payments recorded against it. Run the same sync twice, or replay it after a crash, and you land on the same answer.
3. **Your node decides what is on chain.** The wallet tells you which payments it found. Your own Zebra node tells you whether the blocks they sit in are still part of the chain.

## Before you start

- **Versions.** Everything here was checked against Zallet v0.1.0-beta.5 (17 December 2026) and Zebra v8.0.1. Zallet beta.5 needs `zebrad` 8.0.0 or later, not the 8.0.0 release candidates, which don't activate NU8 on Mainnet. Build `zebrad` with the `indexer` feature, set `indexer_listen_addr`, and run it on the same machine as Zallet, as the [Zallet book](https://zcash.github.io/zallet/) describes. The Zallet chain backend runs on Linux only.
- **Zallet is beta.** RPC names and fields change between releases. Before trusting a field name on this page, run `zallet rpc help` against your own binary, as the [Zallet quick reference](/using-zcash/zallet-quick-reference-guide) recommends.
- **Keep Zebra upgraded.** Zebra releases stop themselves at a fixed height so nobody runs stale consensus rules. The v8.0.1 release notes say 8.0.x warns after block 3,752,931 and halts after block 3,777,123, around 12 January 2027. A payment server on a halted node stops seeing payments, so alert on node height.
- **Keep every port private.** Zallet's and Zebra's JSON-RPC are plain HTTP with Basic auth. Zebra's indexer port (`indexer_listen_addr`), which Zallet reads chain state through, has no authentication at all. Bind all of them to `127.0.0.1`. Zallet refuses a non-loopback `bind` unless you set `allow_insecure_remote_bind`. Create Zallet credentials with `zallet add-rpc-user <name>`.
- **Turn on Zebra's JSON-RPC.** It's off until you set `listen_addr`; the suggested value is `127.0.0.1:8232` on Mainnet. By default Zebra writes a cookie file for authentication, or you can set `rpc_user` and `rpc_password`. Zallet uses it for the mempool and for sending transactions, and your service uses it for block hashes.

## Set up a receiving account

The payment server needs to see incoming payments and hand out addresses. It should not be able to spend. How you get there depends on one gap in Zallet today.

**Zallet can't import an Orchard viewing key yet.** In v0.1.0-beta.5, `z_importviewingkey` accepts only Sapling extended full viewing keys (`zxviews…`). A unified full or incoming viewing key fails with "Invalid viewing key". A Sapling-only view account can't see Orchard or Ironwood payments. Since NU8, no new value can enter the Sapling pool, so only customers who still hold Sapling funds could pay a Sapling address. A Sapling-only account would miss nearly every payment. The [Zallet page](/zcash-tech/zallet) says unified viewing keys can be imported, but the beta.5 source does not support that.

That leaves two setups that work.

### Option 1: a locked Zallet with its own receiving account

Zallet always encrypts mnemonics and spending keys to an [`age`](https://age-encryption.org) identity, and that identity can be protected with a passphrase. A Zallet whose identity is never unlocked still starts, scans blocks and the mempool, and answers every call this guide uses: `z_getaddressforaccount`, `z_listtransactions`, `z_listunifiedreceivers` and `getwalletstatus`. Scanning only needs the viewing keys, which Zallet keeps unencrypted in `wallet.db`. Every call that would spend, such as `z_sendmany` or `z_sendfromaccount`, fails with error -13, "Wallet is locked".

Do the setup before the server takes any traffic:

1. With Zallet stopped, create a passphrase-protected identity and a mnemonic. Choose a long passphrase and don't store it on the server.

   ```bash
   zallet generate-encryption-identity -p
   zallet init-wallet-encryption
   zallet generate-mnemonic
   ```

2. Back up the mnemonic. Zallet never displays it, so export it and decrypt the export with the `age` tool, write the words down offline, and don't keep a decrypted copy. Then confirm the backup, still with Zallet stopped. Until you do, both `z_getnewaccount` and `z_getaddressforaccount` refuse with error -18.

   ```bash
   zallet export-mnemonic --armor --seedfp <seed fingerprint> > mnemonic.age
   age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
   zallet confirm-backup
   ```

3. Start Zallet and let it sync. Unlock it for one minute, create a receiving account for customer payments and nothing else, and lock it again. `@-` makes `zallet rpc` prompt for the passphrase without echoing it, which keeps it out of your shell history.

   ```bash
   zallet rpc walletpassphrase @- 60
   zallet rpc z_getnewaccount '"shop-payments"'
   zallet rpc walletlock
   ```

From then on, never unlock this wallet on the payment server. It comes back locked after a restart, because Zallet never asks for the passphrase at startup.

To move the money, sign somewhere else:

- Restore the mnemonic in a wallet on another machine and sweep the funds to cold storage, or
- Build the transaction on the server with `pczt_create` and `pczt_prove`, which need no keys. Sign it with `pczt_sign` in a wallet that holds the seed. Run `pczt_extract` back on the server, so its wallet records the spend, and broadcast the transaction with Zebra's `sendrawtransaction`.

Sweep often so that little sits in the receiving account. Sweeping doesn't erase anything you rely on: `z_listtransactions` still lists spent payments.

Know what a stolen server gives away with this setup:

- Every payment the account has received and will receive, because viewing keys and history sit unencrypted in `wallet.db`.
- The encrypted mnemonic. Funds stay safe only as long as the passphrase does.

### Option 2: a scanner that takes a unified viewing key

If no spending material may touch the server, not even encrypted, use a scanner that accepts a unified viewing key. The [BTCPay Server Zcash plugin](/guides/btcpayserver-zcash-plugin) does this with a Zkool backend and a UFVK. The engine in this guide needs only three wallet calls, `addressForIndex`, `status` and `listReceived`, so you can replace the Zallet adapter with another scanner and keep everything else. Once Zallet can import unified viewing keys, an account made from an incoming viewing key becomes the simplest setup.

Whatever scans for you must understand Ironwood. Ironwood notes use a different plaintext lead byte from Orchard notes ([ZIP 2005](https://zips.z.cash/zip-2005)), so the scanner has to know about Ironwood to read them. Check this before you rely on a scanner. [Viewing keys](/zcash-tech/viewing-keys) notes that Zkool added Ironwood support in version 6.24.0. The key itself is fine: a viewing key created before NU6.3 still finds Ironwood payments ([ZIP 326](https://zips.z.cash/zip-0326)).

## Create an invoice

### Lock the amount in zatoshis

Convert the price to ZEC once, when the invoice is created, and store it as an integer number of zatoshis (1 ZEC = 100,000,000 zatoshis). Never add or compare ZEC as floating-point numbers: in JavaScript `0.1 + 0.2 !== 0.3`.

Give the invoice a short lifetime, 15 minutes by default, so the exchange rate you quoted doesn't drift too far. A wallet paying a ZIP 321 request adds the network fee on top, so the full amount arrives. An exchange that takes its withdrawal fee out of the amount will underpay, and the invoice shows as `underpaid`.

```js
function zecToZats(input) {
  const m = /^(\d+)(?:\.(\d{1,8}))?$/.exec(String(input).trim());
  if (!m) throw new Error(`invalid ZEC amount: ${input}`);
  return BigInt(m[1]) * 100_000_000n + BigInt((m[2] || "").padEnd(8, "0"));
}
```

### Hand out a fresh address

One account can produce an effectively unlimited number of diversified addresses. Without the viewing key, nobody can tell they belong to the same wallet, and scanning for all of them costs the same as scanning for one. Use the invoice number's slot, a diversifier index, to derive a new address for each invoice:

```bash
zallet rpc z_getaddressforaccount '"<account_uuid>"' '["orchard"]' 1042
```

Ask for `["orchard"]` and nothing else:

- **Ironwood payments arrive at Orchard receivers.** There is no separate Ironwood receiver type. A receiver belongs to the Orchard protocol, not to a pool, and since NU6.3 a sending wallet must deliver to the Ironwood pool ([ZIP 326](https://zips.z.cash/zip-0326)).
- **Sapling is closed to new funds.** Since [NU8](/zcash-tech/nu8) activated in December 2026, the Sapling pool accepts no new value, and wallets should not create unified addresses with a Sapling receiver ([ZIP 219](https://zips.z.cash/zip-0219)).
- **A transparent receiver would make the payment public.** Leaving `receiver_types` empty also adds one, and that pulls Zallet into a transparent gap limit that eventually refuses new addresses.

Asking for the same index twice with the same receiver types returns the same address. That makes the call safe to retry. Store the index with the invoice, and never hand the same index to two invoices.

Don't match payments on the exact string you displayed. `z_listtransactions` reports the address the wallet stored for each note, and nothing guarantees it's the same string. Match on the `orchard` value that `z_listunifiedreceivers` returns for the address instead, a unified address holding only that one receiver:

```js
async addressForIndex(index) {
  const res = await this.rpc.call("z_getaddressforaccount", [this.accountUuid, ["orchard"], index]);
  const { orchard } = await this.rpc.call("z_listunifiedreceivers", [res.address]);
  return { address: res.address, receiver: orchard }; // show `address`, match on `receiver`
}
```

A double-clicked "Pay" button must not create two invoices. Make the order ID unique in the database, and return the existing invoice when it's already there.

### Set an expiry in time and in blocks

Record two expiry values:

- `expires_at`: wall-clock time, for your checkout page.
- `expiry_height`: the current height plus the lifetime divided by 25 seconds. That gives a chain-based deadline for the case where your backend was down when the customer paid.

A payment counts toward the invoice if you saw it before `expires_at`, or if it was mined at or below `expiry_height`. The [edge cases](#edge-cases) section shows why both are needed.

### Show a payment request

Put the address and amount into a [ZIP 321](https://zips.z.cash/zip-0321) URI and show it as a QR code and a link, so the customer's wallet fills in everything and they only confirm. [Payment request URIs](/using-zcash/payment-request-uris) covers the format for users.

```text
zcash:u1…?amount=0.25&message=Order%2042
```

Write the amount as plain decimal ZEC with at most 8 decimal places. A memo, if you add one, is base64url without padding, at most 512 bytes. A memo on a transparent address makes the whole URI invalid. The companion code builds URIs this way and checks them against the examples in ZIP 321 itself.

You don't need a memo. The address already identifies the invoice, and the customer's wallet controls the memo, so it can't be trusted. If you want one for the customer's own records, keep it to an order reference and never put personal data in it.

## Detect payments

### Poll on a short timer

Zallet has an `external.notify` setting, the equivalent of `walletnotify`, but it isn't implemented yet: Zallet logs a warning that the option is unused. There is no subscription API either, so poll. Zallet itself checks the node's mempool every second, so polling every 5 to 10 seconds is plenty. Make sure two polls never overlap in one process.

### Read `z_listtransactions`, not `z_listunspent`

`z_listunspent` looks like the obvious call, but in beta.5 it is the wrong one for detection:

- It never lists mempool payments, even with `minconf` set to 0.
- It hides notes of 1,000 zatoshis or less, the ZIP 317 marginal fee since ZIP 2009 cut it from 5,000.
- A payment disappears from it as soon as you create a transaction that spends it, so sweeping your funds erases your payment history.
- Its `addresses` filter matches nothing once you pass more than one address.

`z_listtransactions` (marked experimental in the source) lists mined and unmined transactions, with each output's address and its value in zatoshis. Leave `end_height` out, because Zallet only includes unmined transactions when it's omitted. Then keep only outputs that are genuine customer payments:

```js
for (const tx of page) {
  for (const o of tx.outputs) {
    if (o.to_account !== accountUuid) continue;    // outputs are listed per transaction, not per account
    if (o.is_change || !o.to_address) continue;     // change and internal outputs
    if (o.from_account === accountUuid) continue;   // your own transfers
    rows.push({
      txid: tx.txid, pool: o.pool, outputIndex: o.output_index,
      receiver: await orchardReceiver(o.to_address),
      valueZats: BigInt(o.value),                   // zatoshis (z_listunspent's `value` is ZEC)
      minedHeight: tx.mined_height,                 // null while unmined
      expired: tx.expired_unmined,
    });
  }
}
```

The `from_account` and `is_change` checks also keep your own housekeeping out of the books. If an account still holds Orchard funds from before NU6.3, moving them through [the turnstile](/zcash-tech/the-turnstile) can produce transactions that look like a customer paying from Orchard funds ([ZIP 318](https://zips.z.cash/zip-0318)). The difference is where the money goes: migration outputs go to your internal change receivers, which you never hand out. So sort payments by which receiver they reached, never by what the transaction looks like. A receiving account created after NU6.3 never holds Orchard funds, so it never sees these.

Store each payment under the key `(txid, pool, output_index)`. That key is what makes reconciliation idempotent: rescans, repeated rows and replayed syncs can never count one output twice. One transaction paying the same invoice in two outputs is two rows, and both count.

### Only reconcile against a synced wallet

While Zallet is catching up, or recovering from a reorg, it holds a sync lock. `getwalletstatus` reports it:

```json
{
  "node_tip":   { "blockhash": "…", "height": 3700120 },
  "wallet_tip": { "blockhash": "…", "height": 3700120 },
  "fully_synced_height": 3700120,
  "locked": false
}
```

`locked` here means "not synced", not wallet encryption. Skip the whole sync when:

- `locked` is true, or `wallet_tip` or `fully_synced_height` is missing.
- `fully_synced_height` is more than a couple of blocks behind your node.
- Your node doesn't have `wallet_tip.blockhash` at that height, meaning the wallet is on a branch the node dropped.

Never expire an invoice in a sync you skipped. A payment you haven't scanned yet might be sitting in a block the wallet hasn't reached.

## Choose a confirmation count

[ZIP 218](https://zips.z.cash/zip-0218) cut block spacing to 25 seconds when NU7 activated in November 2026. Faster blocks mean more of them go stale. ZIP 218 puts the theoretical stale rate at about 3.3%, against an observed 0.4% before NU7, and a test on a 99-node devnet measured 4.9%. So a payment with one confirmation is more likely to be undone than it used to be.

There is no official confirmation count for merchants. The closest guidance:

- [ZIP 315](https://zips.z.cash/zip-0315) suggests 10 confirmations before a wallet treats funds from someone else as spendable. That figure predates 25-second blocks, when 10 blocks took 12.5 minutes.
- ZIP 218 explains how to translate it. Under models based on hash power, the same protection against rollback now takes slightly more than a third of the time. Under economic models it takes about the same time. Waiting the old 12.5 minutes means about 30 blocks.
- [ZIP 203](https://zips.z.cash/zip-0203): "UIs and services must never rely on zero-confirmation transactions in Zcash."

| Confirmations | Time at 25 seconds | A reasonable use |
|:--|:--|:--|
| 0 (seen, not mined) | seconds | Show "payment received, confirming". Never ship on it |
| 10 | about 4 minutes | Small amounts, where a rare reversal is an acceptable loss |
| 30 | 12.5 minutes | Ordinary orders: the same wait as 10 blocks before NU7 |
| 60 or more | 25 minutes or more | High-value or irreversible deliveries |

The [NU7 page](/zcash-tech/nu7) makes the same point: pick the count from the time and security you need, not from habit. Whatever you choose, count confirmations up to `fully_synced_height`, not your node's tip, so you never credit blocks the wallet hasn't scanned.

## Handle reorgs

A reorg replaces the most recent blocks with a different set. A payment in a replaced block either reappears in a new block, which is common, or vanishes because a conflicting transaction won, which is rare.

Zallet handles the wallet side. On every tip change it finds the fork point, rewinds and rescans. Transactions above the rewind point are marked unmined rather than deleted, and they stay listed with `mined_height: null` until they are mined again or expire.

How deep a reorg can go matters for how long you keep watching. Zebra keeps up to 1,000 blocks it can roll back, about 7 hours, as a local node policy. Under heavy load it can keep as few as 100. ZIP 218 says implementations should support rolling back at least 600 blocks. Nothing on Mainnet provides finality yet: Crosslink runs only on Shielded Labs' Feature Net.

Your service should still check for itself, because it stores what the wallet told it. The engine records the block hash of every mined payment and does two cheap checks on each sync:

1. Is the tip from the last sync still on the chain at the same height? If so, nothing below it changed and no stored payment can have been reorged out. That costs one RPC.
2. If not, compare each young payment's stored block hash with your node's hash at that height. Any payment whose block is gone goes back to unmined, and its confirmations start again.

```js
// Simplified from src/engine.js
const ancestryIntact = lastTipHash && (await chain.getBlockHash(lastTipHeight)) === lastTipHash;
if (!ancestryIntact) {
  for (const b of minedPaymentBlocksWithin(reorgWindow)) {
    if ((await chain.getBlockHash(b.mined_height)) !== b.block_hash) orphaned.push(b);
  }
}
```

`z_listtransactions` gives no block hashes, so take them from Zebra with `getblockhash <height>`.

If a reorg drops a payment from an invoice you already marked paid, raise an alert rather than quietly changing the status. With 30 confirmations this should essentially never happen, but if goods have shipped, a person needs to know.

## Edge cases

| What happens | What the engine does | What you do |
|:--|:--|:--|
| Customer pays the right amount | `confirming`, then `paid` after the required confirmations | Ship |
| Customer pays part of the amount | `underpaid`, waiting for the rest until expiry | Show the remaining balance and keep the same address |
| Partial payment, then the invoice expires | `expired`, with the partial amount as `refund_due` | Refund, or ask them to pay a new invoice |
| Customer pays twice, or too much | `paid`, with the extra as `refund_due` | Refund the difference |
| Payment arrives after expiry | Not credited. Recorded as `refund_due` | Refund, or honor it manually |
| Payment seen before expiry but mined after | Counts: it was seen in time | Nothing |
| Your backend was down when they paid | Counts if it was mined by `expiry_height` | Nothing |
| Transaction is never mined (it expired, or a conflicting one won) | Stops counting when Zallet reports `expired_unmined`, or after 240 blocks unmined, with a `payment.stuck` event | Look into it. If it's mined later, it counts again |
| Several outputs to one invoice in one transaction | Summed | Nothing |
| Change or turnstile migration outputs | Ignored | Nothing |
| A reorg undoes a settled payment | Back to `confirming` or `awaiting_payment`, plus a `payment_reversed` event | Investigate before shipping anything else |

Some background on the less obvious rows:

- **Transactions that never get mined.** An unmined transaction dies at its expiry height. With NU7, ZIP 218 recommends that wallets raise the default expiry delta from 40 to 120 blocks, still about 50 minutes ([ZIP 203](https://zips.z.cash/zip-0203)). Zallet keeps listing an unmined transaction until that height passes, then sets `expired_unmined`. An expiry height of 0 means the transaction never expires, so Zallet never flags it. Give unmined payments your own deadline: the engine stops counting one after 240 blocks and emits `payment.stuck` for a person to review.
- **Missing rows.** Zallet doesn't delete unmined transactions, so a payment missing from one listing is a glitch, usually a row that shifted between pages while new transactions arrived. The engine waits for a second miss before it stops counting a payment, which also suits scanners that do drop rows.
- **Time-based deadlines.** Late and early are judged by your clock and the chain together, never by your clock alone. A server that was down must not reject a customer who paid on time.

### Refunds

A shielded payment doesn't reveal where it came from, so you can't send the money back to its source. Ask for a refund address when a refund comes up, or collect an optional one at checkout. Some wallets put a reply-to address in the memo, but nothing standard guarantees it, and the sender controls it. Confirm a refund address with the customer through your own account system before sending money to it.

## Tell your shop

Don't call your shop's API from inside the sync. Write events to an outbox table in the same transaction as the status change, then deliver them separately:

- **At-least-once delivery.** If your process crashes between a successful send and marking the event delivered, the event goes out again. Receivers must ignore an event ID they've already handled.
- **Retry with backoff.** A shop that's down for an hour shouldn't lose payments.
- **Sign every request.** Compute an HMAC over the timestamp and the exact body, and have the receiver reject old timestamps. That blocks forged and replayed webhooks.

```js
function signWebhook(secret, timestamp, body) {
  return crypto.createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}
```

The engine emits `invoice.created`, `payment.detected`, `invoice.underpaid`, `invoice.confirming`, `invoice.paid`, `invoice.expired`, `invoice.refund_due`, `invoice.payment_reversed` and `payment.stuck`. Each one carries the invoice's amounts as strings of zatoshis.

## Handle viewing keys and wallet files

A viewing key can't move money, but it shows everything that reaches an account, for good. Handle it like customer data.

- **Use the narrowest key.** An incoming viewing key (UIVK) sees payments arriving at your addresses. A full viewing key (UFVK) also shows your change and everything you send ([ZIP 316](https://zips.z.cash/zip-0316)). Detection only needs incoming payments. [Viewing keys](/zcash-tech/viewing-keys) covers what each key reveals.
- **Protect `wallet.db`.** Zallet keeps viewing keys, addresses and transaction history unencrypted in it. Restrict its file permissions, encrypt the disk, and back it up with `zallet backup` rather than copying the file while Zallet runs. Encrypt the backups as well.
- **Keep keys out of everything else.** Never send a viewing key to the browser, and keep it out of logs, error trackers, analytics and support tickets. Payment records deserve the same care: an address next to an order ID says exactly who paid what.
- **Draw account boundaries on purpose.** Anyone holding an account's viewing key sees every payment to every address in it. If an auditor or partner should see only one store, give that store its own account. [Detecting shielded payments](/zcash-tech/detecting-shielded-payments) explains the cost of each design.
- **Plan for a leak.** A viewing key can't be revoked. If one leaks, create a new account, issue new invoices from it and sweep the old one. Everything the old account received stays visible to whoever holds the key.
- **Know who else holds it.** A hosted processor that holds your viewing key sees your payments too. That's the price of not running your own node.

## Production checklist

- [ ] Zebra and Zallet on supported versions, with an alert before Zebra's end-of-support halt height
- [ ] RPC bound to localhost or a private network, with credentials from `zallet add-rpc-user`
- [ ] One Orchard-only address per invoice, the index stored, and order IDs unique
- [ ] Amounts stored as integer zatoshis everywhere, including webhooks
- [ ] Detection through `z_listtransactions`, gated on `getwalletstatus`
- [ ] Confirmation count chosen per order value. Nothing ships on zero confirmations
- [ ] Block hashes stored and checked against your own node
- [ ] Refund flow for partial, double, late and expired payments
- [ ] Webhooks signed, retried and deduplicated by event ID
- [ ] Spending keys kept off the payment server, and the wallet database and backups protected
- [ ] A deadline for payments that stay unmined
- [ ] Alerts for: sync skipped for more than a few minutes, node halted or behind, `payment_reversed`, `payment.stuck`, refunds due
- [ ] A test payment on testnet, and a small one on Mainnet, before taking real orders

## Test it

The companion code runs on Node.js 24 with no dependencies: `npm test`. Its suite uses a fake chain that can mine blocks and reorg, and a fake wallet that reads from it the way Zallet would. It replays every row of the edge cases table, plus shallow and deep reorgs, a wallet that lags or sits on another branch, flaky listings, payments that stay unmined, duplicate RPC rows, concurrent checkouts and webhook retries. To check the tests themselves, each safeguard in the engine was disabled in turn, and every one of those changes made at least one test fail.

The Zallet adapter is tested against a local HTTP server that answers with the response shapes in the Zallet v0.1.0-beta.5 source. That checks parsing and filtering, not a live wallet. Before going live, run the service against Zallet on testnet and send it real payments: a full one, a partial one, a double one and a late one.

## Related pages

- [Detecting shielded payments](/zcash-tech/detecting-shielded-payments): how trial decryption works, what scanning costs and how to choose an account design
- [Zallet](/zcash-tech/zallet) and the [Zallet quick reference](/using-zcash/zallet-quick-reference-guide)
- [Migration guide: zcashd to Zebrad and Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet)
- [Viewing keys](/zcash-tech/viewing-keys)
- [Payment request URIs](/using-zcash/payment-request-uris)
- [Ironwood](/zcash-tech/ironwood), [the turnstile](/zcash-tech/the-turnstile) and [NU8](/zcash-tech/nu8)
- [BTCPay Server Zcash plugin](/guides/btcpayserver-zcash-plugin) and [payment processors](/using-zcash/payment-processors), if you'd rather not build this yourself

## References

- [ZIP 203: transaction expiry](https://zips.z.cash/zip-0203)
- [ZIP 218: 25-second block target spacing](https://zips.z.cash/zip-0218)
- [ZIP 219: disabling addition of new value to the Sapling chain value pool](https://zips.z.cash/zip-0219)
- [ZIP 315: best practices for wallet implementations](https://zips.z.cash/zip-0315)
- [ZIP 302: standardized memo field format](https://zips.z.cash/zip-0302)
- [ZIP 316: unified addresses and unified viewing keys](https://zips.z.cash/zip-0316)
- [ZIP 317: proportional transfer fee mechanism](https://zips.z.cash/zip-0317)
- [ZIP 318: Orchard to Ironwood migration](https://zips.z.cash/zip-0318)
- [ZIP 321: payment request URIs](https://zips.z.cash/zip-0321)
- [ZIP 326: NU6.3 consequences for wallets](https://zips.z.cash/zip-0326)
- [ZIP 2005: Ironwood quantum recoverability](https://zips.z.cash/zip-2005)
- [Zallet source](https://github.com/zcash/zallet) and the [Zallet book](https://zcash.github.io/zallet/)
- [Zebra v8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1)
