<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Memos.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Memos

## TL;DR

* A memo is a short note you attach to a payment sent to a shielded address. It is encrypted, so people watching the blockchain cannot read it.
* The memo field holds up to 512 bytes of text.
* People use memos to say who sent a payment and what it was for, or to send a private message.
* Payments to transparent addresses cannot carry a memo.
* A [payment request link](/using-zcash/payment-request-uris) can fill in the memo for you so that a shop can tag each order.

## Core Explanation

### Sending Encrypted Memos

When sending a Z2Z (shielded-to-shielded) transaction, you can include a memo (message) in the transaction. This memo can be used for several different things.

### Signing Transactions

Memos are primarily used for signing payments. Since shielded transactions encrypt your data, you're not able to see who sent you ZEC and what the ZEC might've been for. Users can use the memo field to sign their name or pseudonym to let their counterpart know who the transaction was from. They can also describe what the transaction was for.

### Sending a Message

Another use case for the encrypted memo is to send a message to someone with a z-addr. These messages can be about anything, whether it be a [reminder to a friend](https://twitter.com/iansagstette/status/1542142468505870336) or a [sensitive message that needs to remain as private as possible](https://twitter.com/InsideZcash/status/1545800146352578560).

### Love Notes on the Blockchain

There was a person who sent their partner a love note in one of the first blocks in the Zcash blockchain. Someone found that their partner had sent them a file via a Zcash memo. This file was a ticket to a special event overseas that she and her distant lover had been talking about attending together. The memo was a love note.

## Visual / Analogy

Think of a shielded payment as a sealed envelope with money inside. The memo is a note folded in with the money.

The blockchain is the post office. It carries the envelope and records that it arrived, and it never opens it. The person who opens the envelope reads the note. A transparent payment is a postcard, so there is no envelope to fold a note into.

## Deep Dive

### What fits in a memo

The memo field is always exactly 512 bytes. A shorter text memo is padded with zero bytes before it is encrypted, so every memo looks the same size on-chain.

Most memos are plain UTF-8 text. [ZIP 302](https://zips.z.cash/zip-0302) also reserves memos that start with a byte of `0xF5` or higher for other kinds of data, and a memo of `0xF6` followed by zeros means "no memo".

Each shielded output in a transaction carries its own memo, so one transaction that pays several people can include a different note for each of them.

### Advanced

Here is how to use Zcash Shielded Memos with the Magic-Wormhole CLI to securely send files from one computer to another! The sender puts a one-time Magic-Wormhole code in a shielded memo, and the receiver's wallet reads the code and fetches the file.

The video below was recorded with zcashd. zcashd reached its End-of-Support halt on 18 July 2026, so the [receiving script](https://github.com/ZecHub/zechub/blob/main/site/tutorials/ZcashMagicWormhole/receiveOwlsWormhole.sh) now reads memos from [Zallet](/zcash-tech/zallet) instead of `zcash-cli`. The steps below are for the Zallet version.

<div className="my-8 w-full aspect-video max-w-3xl mx-auto rounded-2xl overflow-hidden shadow-lg bg-black">
  <iframe
    className="w-full h-full"
    src="https://www.youtube.com/embed/8iqPCza9o6A"
    title="DEMO: Encrypted File Transfer with Zcash 📁"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowFullScreen
    loading="lazy"
  />
</div>

#### What you need

- **On both computers:** the [Magic-Wormhole](https://magic-wormhole.readthedocs.io/) command-line tool (`wormhole`).
- **On the receiving computer:** [Zallet](https://zcash.github.io/zallet/) v0.1.0-beta.5 or later, running and synced against a [Zebra](/zcash-tech/zebra-full-node) node, plus `jq`. Use the [newest Zebra release](https://github.com/ZcashFoundation/zebra/releases); versions before 8.0.0 cannot follow the NU8 network upgrade of 17 December 2026. Zallet reads Zebra's data directly, so both must run on the same Linux machine. Build `zebrad` with the `indexer` feature, as Zallet's setup guide asks. The steps below also worked with a release binary on Regtest. `zallet rpc` needs `bind` set in the `[rpc]` section of `zallet.toml`, because the RPC server is off by default. See Zallet's [installation guide](https://zcash.github.io/zallet/guide/installation/) for the backend and [wallet setup](https://zcash.github.io/zallet/guide/setup.html) for `bind`. Zallet is still in beta.
- **On the sending computer:** any wallet that can write a memo on a shielded payment.

#### Steps

1. On the receiving computer, download [receiveOwlsWormhole.sh](https://github.com/ZecHub/zechub/blob/main/site/tutorials/ZcashMagicWormhole/receiveOwlsWormhole.sh) and start it with `bash receiveOwlsWormhole.sh`. If Zallet uses a non-default data directory, start it with `ZALLET="zallet --datadir /path/to/zallet" bash receiveOwlsWormhole.sh`.
2. Get one of the wallet's addresses to pay. If the wallet has no account yet, create one with `zallet rpc z_getnewaccount '"<name>"'`. `zallet rpc z_listaccounts` lists the accounts, and `zallet rpc z_getaddressforaccount '"<account-uuid>"'` gives a Unified Address.
3. On the sending computer, choose a code that starts with a number and has no spaces, such as `7-crossover-clockwork`. Start the transfer with [shieldData.sh](https://github.com/ZecHub/zechub/blob/main/site/tutorials/ZcashMagicWormhole/shieldData.sh), which runs `wormhole send --code`, and leave it running:

   ```bash
   bash shieldData.sh 7-crossover-clockwork myfile.pdf
   ```

4. Send a small shielded payment to the receiver's address with the code as the memo.
5. Once the payment is mined and Zallet has scanned that block, the script prints `Current Memo: 7-crossover-clockwork`. Answer `y` and `wormhole receive` downloads the file.

Things to know:

- The script checks `zallet rpc getwalletstatus` every 5 seconds. When the wallet's scanned height (`fully_synced_height`) goes up, it runs `zallet rpc z_listunspent` and reads `memoStr` from the newest shielded note that has a text memo. zcashd's `getbestblockhash` and `getblock` are node methods that Zallet does not have.
- Zallet's `z_listunspent` also lists transparent outputs, which never carry a memo, and leaves `memoStr` out until it has fetched the full transaction. The script skips both, and it retries while Zallet reports that the wallet is still catching up.
- `z_listunspent` only shows unspent notes. If the wallet spends the note that carried the code before the script reads it, the memo is no longer listed.
- To send the code from Zallet instead of a mobile wallet, note that `z_sendmany` takes the memo as hex, not text:

   ```bash
   CODE=7-crossover-clockwork
   MEMO=$(printf '%s' "$CODE" | od -An -tx1 | tr -d ' \n')
   zallet rpc z_sendmany '"<your-unified-address>"' '[{"address":"<receiver-unified-address>","amount":0.0001,"memo":"'"$MEMO"'"}]'
   ```

   With no privacy policy given, Zallet uses `FullPrivacy` and refuses a payment that would move funds between shielded pools; the error names the policy that would allow it. Since NU8, a payment to a Sapling-only address works only if it is funded entirely from Sapling notes.

## Related Pages

- [Payment Request URIs](/using-zcash/payment-request-uris): put a memo into a `zcash:` link or QR code.
- [Transactions](/using-zcash/transactions): shielded and transparent transaction types.
- [Shielded Pools](/using-zcash/shielded-pools): where the shielded notes that carry memos live.
- [Wallets](/using-zcash/wallets): use the Shielded Memo filter to find wallets that support memos.
- [Zallet Quick Reference Guide](/using-zcash/zallet-quick-reference-guide): read received memos from the command line.
- [Zcash Tools for Creators](/using-zcash/creators-and-tips): tipping tools that send a message along with the tip.

### Resources

[The Encrypted Memo Field](https://electriccoin.co/blog/encrypted-memo-field/)

**Last updated:** December 2026
