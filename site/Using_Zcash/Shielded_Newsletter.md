<a href="https://github.com/ZecHub/zechub/edit/main/site/Using_Zcash/Shielded_Newsletter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Shielded Newsletter

> Send a markdown note to a list of shielded addresses as Zcash memos, using Zallet. The recipient list and the note stay off transparent addresses.

A shielded newsletter is a series of shielded transactions. Each output pays a tiny amount to a recipient Unified Address and carries the next slice of the note in the memo field. Zallet builds and sends those transactions. Zebra only provides chain data.

The scripts live in [`site/tutorials/shieldedNewsletter`](https://github.com/ZecHub/zechub/tree/main/site/tutorials/shieldedNewsletter). They were written for an early Zallet and are not safe to run as-is against the current release. This page is the updated procedure. Checked against Zallet `v0.1.0-beta.5`, Zebra `8.0.1` and the Zallet book as of 29 December 2026.

## What you need

- Zebra 8.0.0 or later, fully synced on the same machine, with RPC bound to localhost. Zallet reads Zebra's state directly and no longer uses Zaino. Build `zebrad` with the `indexer` feature (`git checkout` the newest [release tag](https://github.com/ZcashFoundation/zebra/releases), then `cargo build --release -p zebrad --features indexer` in the Zebra repo), which the release binaries and Docker images leave out. Without it Zallet still starts and shows no error, but it can't look up which transaction spent a transparent output. In a Regtest test without it, a restored wallet still showed the right balance after a full scan; this was not tested on Mainnet. In the `[rpc]` section of `zebrad.toml`, set `listen_addr = "127.0.0.1:8232"` and `indexer_listen_addr = "127.0.0.1:8230"`; Zebra leaves both off by default. Zebra 7.x and the 8.0.0 release candidates cannot follow Mainnet past [NU8](/zcash-tech/nu8) (block 3,685,000, 17 December 2026).
- Zallet `v0.1.0-beta.5` or newer, wallet build, on Linux, with its RPC bound to localhost. The book lists `z_sendmany` as implemented. A numeric fee is rejected: if you pass `fee`, it must be `null`, because Zallet always uses the ZIP 317 fee.
- A funded account whose Unified Address can spend shielded funds.
- Recipient Unified Addresses. A memo on a transparent address is an error. Since NU8, Zallet also rejects a payment that can only go to a Sapling receiver, unless the transaction is funded only from Sapling notes.

If you are upgrading from Zallet beta.4 and Zebra 7.x, upgrade both together. First save a copy of the wallet with `zallet backup <file>`, because beta.4 cannot open the wallet database once beta.5 has opened it. Then stop both programs and copy Zebra's `state/v29` folder to a place outside its cache directory. Zebra 8 converts that state to v30, and the change is one-way.

Do not put a funded address or a cookie in the wiki or in a committed script. The current `txBuilderFromFile.sh` has a Unified Address hardcoded. Replace it locally and do not commit it.

## Configure Zallet

Generate a config with the Zallet that you are running, then point it at Zebra. The sample in the old tutorial uses `as_of_version = "0.0.0"` and a personal home path. Treat that file as a snapshot, not a template. There is no `zallet init` command.

```bash
mkdir -p ~/.zallet
zallet example-config --this-is-beta-code-and-you-will-need-to-recreate-the-example-later
```

In `~/.zallet/zallet.toml`, uncomment and set these lines, including the `[indexer.read_state_service]` header. The paths are Zebra's default cache directory; use your own home path.

```toml
[indexer]
validator_address = "127.0.0.1:8232"
validator_cookie_path = "/home/<username>/.cache/zebra/.cookie"

[indexer.read_state_service]
grpc_address = "127.0.0.1:8230"
zebra_state_path = "/home/<username>/.cache/zebra"

[rpc]
bind = ["127.0.0.1:28232"]
```

Then set up wallet encryption and a seed, and back the seed up. Do this before you start Zallet: the export and `confirm-backup` fail while it is running. You also need [`age`](https://github.com/FiloSottile/age), which decrypts the exported phrase.

```bash
zallet -c ~/.zallet/zallet.toml generate-encryption-identity
zallet -c ~/.zallet/zallet.toml init-wallet-encryption
zallet -c ~/.zallet/zallet.toml generate-mnemonic
zallet -c ~/.zallet/zallet.toml export-mnemonic --armor > mnemonic.age
age -d -i ~/.zallet/encryption-identity.txt mnemonic.age
zallet -c ~/.zallet/zallet.toml confirm-backup
```

The `age` command shows the 24 words. Write them down in order and number them; `confirm-backup` asks for three of them by number. Without this step `z_getnewaccount` fails with "Please acknowledge that you have backed up the wallet's emergency recovery phrase" (see the [Zallet book](https://zcash.github.io/zallet/cli/confirm-backup.html)).

Now start Zallet. It keeps running, so leave it in its own terminal.

```bash
zallet -c ~/.zallet/zallet.toml start
```

In another terminal, check that the wallet is up and synced. `wallet_tip` should match `node_tip`.

```bash
zallet -c ~/.zallet/zallet.toml rpc getwalletstatus
```

`rpc help` lists methods without contacting the wallet, so it does not show that Zallet is running. Bind RPC to `127.0.0.1` only.

## Recipient list

One Unified Address per line, no quotes, no blank lines. The script reads `daoAddresses.md`. The old readme says `daoAddress.md`. That file is not in the repo, and the names do not match.

```text
u1...
u1...
```

## Send one memo

`z_sendmany` is asynchronous. It returns an operation id. Poll `z_getoperationstatus` until the status is `success` or an error. A fixed 5 second sleep, which is what the script does, loses the result when the build takes longer. `z_getoperationresult` consumes the operation, so do not call it until the status is terminal.

Fee is omitted. Zallet computes ZIP 317. Do not pass a number.

```bash
MEMO_HEX=$(printf '%s' "$NOTE" | xxd -p -c 9999)
zallet -c ~/.zallet/zallet.toml rpc z_sendmany \
  "$FROM_UA" \
  "[{\"address\":\"$TO_UA\",\"amount\":0.0001,\"memo\":\"$MEMO_HEX\"}]"
```

The memo field is raw hex, 512 bytes maximum. `ascii2hex` encodes ASCII only. A note with any non-ASCII character fails. `xxd` or `python3 -c 'import sys; sys.stdout.write(sys.stdin.buffer.read().hex())'` handles UTF-8.

Privacy policy defaults to `FullPrivacy`. That is the right default for a shielded recipient. Do not pass `AllowFullyTransparent`.

## Script defects

These are in the tree as of 29 December 2026. Do not run `shieldNewsletter.sh` until they are fixed.

- The chunk loop stores hex, then `hex2ascii` decodes it, then `txBuilderFromFile.sh` encodes it again. The last chunk is not flushed unless a later line overflows 512. A long line is not split. It is sent whole and can exceed the 512-byte memo.
- `txBuilderFromFile.sh` runs Zallet as `sudo -u zebra /usr/local/bin/zallet -d /var/lib/zallet -c /var/lib/zallet/zallet.toml`. Change the user and paths to match your install.
- `toCurl.sh` talks to Zebra on port 8232 with a cookie, and calls `getinfo` and `sendmany`. Zallet does not provide `sendmany`. The mine-wait loop calls `toCurl.sh` without `./`, so unless the script is on your `PATH` the call fails and the loop never ends.
- Line breaks in the note are lost, so each memo arrives as one line.
- A failed send does not stop the script. Once the wait loop works, it goes on to the next chunk and still ends with "Shielded Newsletter sent successfully!".
- Each chunk sends `0.0001` ZEC to every recipient. The ZIP 317 fee is on top. A long note to many addresses spends more than the dust amounts.

## After a fix

A corrected runner should:

1. Read the note as bytes and split on 512-byte boundaries, not on lines.
2. Hex-encode each chunk once.
3. Call `zallet -c <config> rpc z_sendmany` with the funded UA, the recipient array, and no fee argument.
4. Poll `z_getoperationstatus` for that operation id.
5. Record the txid only after `success`.
6. Wait until that payment has 3 confirmations before sending the next chunk. Until then the change can't be spent, and an account with a single note gives `Insufficient balance (have 0, ...)`. Money from somebody else needs 10 confirmations. Both numbers are Zallet's defaults.

The old tutorial page remains at [Shielded Newsletter scripts](https://github.com/ZecHub/zechub/blob/main/site/tutorials/shieldedNewsletter/readme.md). Use this page for the procedure.
