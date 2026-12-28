[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Unified_Addresses.md)

# Unified Address (ZIP 316) Validation

## TL;DR

- A unified address (UA) is one string that carries one or more receivers: transparent, Sapling, or Orchard.
- Decoding takes four steps: Bech32m, inverse F4Jumble, a padding check, and parsing the receivers.
- A string that decodes can still be invalid. ZIP 316 lists rules every consumer must enforce.
- Addresses that start with `u1` follow Revision 0 of ZIP 316, which is Active. Revision 2 adds the `zu` and `tu` prefixes and is still a Draft as of December 2026.
- There is no Ironwood receiver type. Since NU6.3, wallets send payments for an Orchard receiver to the Ironwood pool.

## Core Explanation

This is a learning guide. It does not include a decoder or a payment library. For anything that handles real funds, follow [ZIP 316](https://zips.z.cash/zip-0316) and use the maintained implementations linked below.

### Why decoding Bech32m is not enough

A UA is written in Bech32m, but the bytes inside are scrambled. Before encoding, ZIP 316 applies a reversible transformation called **F4Jumble** to the whole payload. Any change to the payload affects all of it.

This protects against two attacks. In one, an attacker creates an address matching yours in the first and last characters. In the other, an attacker alters your address so it still decodes but loses its shielded receiver. F4Jumble makes both far more expensive.

The protection works only if your software runs every decoding step and check.

### Step 1: Decode Bech32m and check the network

- Read the human-readable part (HRP), the text before the last `1`. For Revision 0, it is `u` on Mainnet and `utest` on Testnet. Mainnet addresses start with `u1`.
- Verify the Bech32m checksum. Reject strings whose checksum is valid only as Bech32.
- Reject strings that mix uppercase and lowercase letters.
- Turn off the 90-character limit from the original Bech32 standard because UAs are usually longer.
- Convert the 5-bit values to 8-bit bytes. Any leftover bits must be zero, with at most four.

### Step 2: Invert F4Jumble

F4Jumble is a 4-round Feistel construction built on the BLAKE2b hash function.

- **Input length:** ZIP 316 accepts 38 to 4,194,368 bytes. Revision 0 originally set the minimum at 48 bytes; either minimum is allowed for a Revision 0 address.
- **Split:** the left part is `min(64, floor(length / 2))` bytes; the right part is the rest.
- **Hash functions:** G and H use the personalization prefixes `UA_F4Jumble_G` and `UA_F4Jumble_H`, followed by the round number and, for G, a block counter.
- **Order:** encoding runs G(0), H(0), G(1), H(1). Decoding runs H(1), G(1), H(0), G(0).

### Step 3: Check and remove the padding

Before scrambling, the encoder adds 16 bytes to the end: the HRP in lowercase ASCII, padded with zero bytes.

- Compare the last 16 bytes with the padding you expect for the HRP from step 1.
- If they differ, reject the address; if they match, remove them.

### Step 4: Parse the items

The remaining bytes are a list of `(typecode, length, content)` items. The typecode and length are compactSize integers that take one byte for small values. Both must be at most `0x2000000`. Reject larger values.

| Typecode | Receiver | Content length |
|---|---|---|
| `0x00` | Transparent (P2PKH) | 20 bytes |
| `0x01` | Transparent (P2SH) | 20 bytes |
| `0x02` | Sapling | 43 bytes |
| `0x03` | Orchard | 43 bytes |

Check that each known receiver's length matches the table. Reject truncated items and extra bytes at the end.

### Which receiver to pay

The sender must use the most preferred receiver type it supports: Orchard, then Sapling, then transparent. ZIP 316 does not let users change this order except in experiments they have opted into.

Two network upgrades affect what happens next:

- **NU6.3 (July 28, 2026).** A payment to an external Orchard receiver must go to the Ironwood pool ([ZIP 326](https://zips.z.cash/zip-0326)). The address format did not change.
- **NU8 (December 17, 2026).** No new value can enter the Sapling pool, so wallets may fund a Sapling output only from Sapling notes. Wallets should also stop putting Sapling receivers in new UAs ([ZIP 219](https://zips.z.cash/zip-0219)).

### Rejection rules for `u1` addresses

Reject the whole address if any of these are true:

- **No shielded receiver.** A Revision 0 address needs at least one Sapling or Orchard receiver. An unrecognized item does not count.
- **Duplicate typecodes.** Each typecode can appear only once.
- **Wrong order.** Items must be in ascending typecode order.
- **Two transparent receivers.** An address can hold P2PKH or P2SH but not both.
- **Invalid content.** Every recognized receiver must be valid under its own encoding rules.
- **Bad structure.** This covers wrong padding, wrong length, truncated items, and trailing bytes.
- **A MUST-understand typecode.** Items from `0xE0` to `0xFC` are not allowed in a Revision 0 address, even if your software knows what they mean.

Ignore other items you do not recognize. This rule lets older wallets read addresses containing newer receiver types.

### Metadata items

Typecodes from `0xC0` to `0xFC` are reserved for metadata, which is information that is not a receiver. A sender must never choose a metadata item as the place to pay.

| Typecode | Meaning | What to do in an address |
|---|---|---|
| `0xC0` | Birthday height, for viewing keys only | Ignore |
| `0xC1`, `0xC2` | Key derivation data, for full viewing keys only | Ignore |
| `0xC3` to `0xDF` | Unassigned | Ignore |
| `0xE0` | Address expiry height | Revision 2 only: apply it, or reject the address |
| `0xE1` | Address expiry time | Revision 2 only: apply it, or reject the address |
| `0xE2` | Post-quantum index mapping, for viewing keys only | Not permitted in addresses |
| `0xE3` to `0xFC` | Unassigned | Reject the address |

### What Revision 2 changes

Revision 2 of ZIP 316 is a Draft, so details can change. Revision 1 was withdrawn.

| | Revision 0 | Revision 2 `zu` | Revision 2 `tu` |
|---|---|---|---|
| Mainnet prefix | `u1` | `zu1` | `tu1` |
| Transparent receivers | Optional | Not allowed | Allowed |
| Shielded receiver required | Yes | In practice, yes | No |
| Expiry metadata | Not allowed | Allowed | Allowed |

The new prefixes let a person see from the first letters whether an address can take transparent funds.

NU8 also introduced transparent outputs protected by post-quantum (PQ) signatures. [ZIP 273](https://zips.z.cash/zip-0273), also a Draft, gives them the provisional receiver typecode `0x04` with 33 bytes of content. Producers may place it only in a `tu` address, either alone or in conjunction with an Orchard receiver. For ZIP 48 threshold (multisignature) addresses, the PQ receiver must be the only receiver.

### Advice for developers

- **Use maintained libraries for real funds.** For a web app, consider compiling the Rust crate `zcash_address` to WebAssembly instead of writing a decoder in JavaScript.
- **Compare decoded receivers.** Two different UA strings can share a receiver, so comparing the strings alone can miss a match.
- **Show enough of the address.** If you shorten a UA on screen, ZIP 316 requires at least the first 20 characters.
- **Test against the official vectors.** Treat a parser you wrote yourself as a study project until it passes them.

### Glossary

| Term | Meaning |
|---|---|
| Unified address (UA) | One address string that holds one or more receivers |
| Receiver | The data needed to pay someone with a specific protocol |
| Item | One entry in a UA: a receiver or a piece of metadata |
| Typecode | The number that identifies the type of an item |
| Consumer | Software that reads an address, such as a sending wallet |
| Producer | Software that creates an address |
| HRP | Human-readable part, the prefix that names the address type and network |
| Bech32m | The text encoding used for UA strings |
| F4Jumble | The reversible scrambling step that protects a UA from tampering |
| Malleability | The ability to change an address into a different valid one without its owner's keys |

## Visual / Analogy

Think of a UA as a sealed envelope with several labeled cards inside. Each card is a different way to pay the same person.

To use it, you open the envelope (Bech32m), put the shuffled contents back in order (F4Jumble), check the seal (the padding), and read the cards (the receivers). If the seal is broken or a card appears twice, reject the whole envelope.

## Common Mistakes

- **Stopping after Bech32m.** A valid checksum says nothing about the receivers inside.
- **Treating typecode order as payment order.** Items are stored from the lowest to highest typecode. Payment preference is a separate list that starts with Orchard.
- **Looking for an Ironwood receiver.** The Orchard receiver (`0x03`) covers both pools because a receiver belongs to the protocol.
- **Applying Revision 2 rules to a `u1` address.** Expiry metadata is valid only with the `zu` and `tu` prefixes.

## Resources

- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [`zcash_address` crate](https://github.com/zcash/librustzcash/tree/main/components/zcash_address) and its [unified address test vectors](https://github.com/zcash/librustzcash/blob/main/components/zcash_address/src/kind/unified/address/test_vectors.rs)
- [`f4jumble` crate](https://github.com/zcash/librustzcash/tree/main/components/f4jumble) and its [test vectors](https://github.com/zcash/librustzcash/blob/main/components/f4jumble/src/test_vectors.rs)
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219) (Draft status, active on Mainnet since NU8)
- [ZIP 273: Post-Quantum Transparent Protocol](https://zips.z.cash/zip-0273) (Draft status, active on Mainnet since NU8)

## Related Pages

- [Unified Addresses](/using-zcash/unified-addresses): the user guide, without the encoding details.
- [Zcash Addresses](/zero-to-zero-knowledge/zcash-addresses): a beginner's introduction to address types.
- [Visualizing Zcash Addresses](/guides/visualizing-zcash-addresses): example UAs with different receivers.
- [Viewing Keys](/zcash-tech/viewing-keys): the keys that share the ZIP 316 encoding.
- [Orchard](/zcash-tech/orchard): the protocol behind the `0x03` receiver.
- [Ironwood](/zcash-tech/ironwood): the pool that now receives those payments.
- [NU8](/zcash-tech/nu8): the upgrade that closed Sapling to new value.
