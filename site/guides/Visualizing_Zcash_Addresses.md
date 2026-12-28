[![Edit Page](https://img.shields.io/badge/Edit-blue)](https://github.com/zechub/zechub/edit/main/site/guides/Visualizing_Zcash_Addresses.md)

# Visualizing Zcash Addresses

## TL;DR

- The prefix tells you the address type: `t1` is transparent, `zs` is Sapling, and `u1` is unified.
- A unified address (UA) holds one or more receivers. More receivers make a longer address and a denser QR code.
- The five unified addresses on this page look unrelated, but they use different combinations of the same three receivers.
- You cannot tell which receivers a `u1` address holds by looking at it. Software has to decode it.
- There is no separate Ironwood address. Wallets now send payments for an Orchard receiver to the Ironwood pool, and existing unified addresses still work.
- The addresses here are examples. Do not send ZEC to them.

## Core Explanation

Zcash supports transparent, shielded, and mixed [transactions](/using-zcash/transactions). A fully shielded transaction within one pool hides the sender, recipient, and amount. Transactions that involve transparent addresses reveal some or all of this information, and moving funds between shielded pools reveals the amount.

A unified address, defined in [ZIP 316](https://zips.z.cash/zip-0316), can hold both transparent and shielded receivers. A receiver is the part of an address that tells a wallet how to pay you with one specific protocol.

### Three main address types

#### Transparent

![QR code of a transparent address that starts with t1](/content-images/219261771-a9957ec3-2841-4073-9cfd-1db9d6-574fc930f0.webp)

35 characters:

`t1goiSyw2JinFCmUnfiwwp72LEZzD42TyYu`

#### Sapling

![QR code of a Sapling address that starts with zs1](/content-images/219261784-1a617e70-f588-4eed-96bf-f0789d-e10ebfc543.webp)

78 characters:

`zs1cpf4prtmnqpg6x2ngcrwelu9a39z9l9lqukq9fwagnaqrknk34a7n3szwxpjuxfjdxkuzykel53`

#### Unified, with all three receivers

![QR code of a unified address with transparent, Sapling, and Orchard receivers](/content-images/219261794-bcc79db6-4dc6-4c6a-867b-3717b8-a3650f8968.webp)

213 characters:

`u1ckeydud0996ftppqrnpdsqyeq4e57qcyjr4raht4dc8j3njuyj3gmm9yk7hq9k88cdkqfuqusgpcpjfhwu3plm2vrd32g8du78kzkm5un357r4vkhz4vhxd4yfl8zvszk99cmsc89qv4trd7jzkcs8h6lukzgy25j8cv76p0g603nrrg6yt6cxsh2v8rmkasskd69ylfyphhjyv0cxs`

A QR code needs more modules (the small squares) to store a longer address. At the same printed size, each square gets smaller.

Orchard and Ironwood have no address formats of their own. An Orchard receiver always sits inside a unified address, and payments to it now arrive in the Ironwood pool.

### The same receivers in different combinations

A wallet can choose which receivers to include. The four addresses below reuse receivers from the 213-character address above.

#### Transparent and Sapling

![QR code of a unified address with transparent and Sapling receivers](/content-images/219267475-38ad1419-0aac-4205-b18e-687328-46b8f12f80.webp)

141 characters:

`u13qutpuktq026dwczvxmnh8mxdacsjx3kg2rrhzgns8zsty53t9y0hqp5d440zc9w7z7zkkjqw8dq0uuc0mkt883464mq8mkys7l4xjnhylh7u3u02ukknurm5yxerqlf500y2atq28e`

#### Transparent and Orchard

![QR code of a unified address with transparent and Orchard receivers](/content-images/219267496-90db21ff-f4e1-4a50-8f2a-1a71d9-7423486eb5.webp)

141 characters:

`u1yvwppp7ann6n3pgkysdu0spvr50w4jf4jwgme3c8x8fp4av59rupgvdd3fddc3f2cwrk3ghs5lxt87ggj8cvjuzcrf4jkejwlu9pc83gk2vtx03ucqcc3ed0furcuypqs6d6swu3nws`

#### Sapling and Orchard

![QR code of a unified address with Sapling and Orchard receivers](/content-images/219267520-6b731ec2-e911-4469-acc5-c39d4a-a89ba01b88.webp)

178 characters:

`u1dq8kg78fgpjsc7dn2ynpdzc8xu99wra0jec4jy30rjqk5frsj62qtgqcu9nn0j8g352phlwprshancgxcuhdcclx0wxtvqylhmuegas7ul8hwnwggy727l05pyujuywtnn4nkfznctaelpkcrqcm9cxhkgv3t9jtrvgym7la5varrmzc`

#### Orchard only

![QR code of a unified address with only an Orchard receiver](/content-images/219267538-1a748fff-4034-4559-96ac-182723-3d69e23dac.webp)

106 characters:

`u1cysntkxwt0h4sahp7rhj7u27pgc2ga7685ekf65g0d5ht5glkfm4zkumhvkd2zg2pdrgv3mrwq2x3vw2yl5u7zef3cr2nqwrzu7v2dsa`

### Compare all seven

| Address type | Transparent | Sapling | Orchard | Characters |
|---|---|---|---|---|
| Transparent | Yes | No | No | 35 |
| Sapling | No | Yes | No | 78 |
| Unified | Yes | Yes | Yes | 213 |
| Unified | Yes | Yes | No | 141 |
| Unified | Yes | No | Yes | 141 |
| Unified | No | Yes | Yes | 178 |
| Unified | No | No | Yes | 106 |

Two of the unified addresses have the same length because Sapling and Orchard receivers are the same size, 43 bytes each. A transparent receiver takes 20 bytes.

The standalone addresses match too. Decode the 213-character address and you find the same transparent and Sapling receivers that the `t1` and `zs1` addresses encode.

### Where the payment arrives since Ironwood

The sender's wallet uses the best receiver it supports: Orchard first, then Sapling, then transparent. Two upgrades in 2026 changed which pool the funds reach:

| Receiver | Where a new payment arrives |
|---|---|
| Orchard | The Ironwood pool, since NU6.3 on July 28, 2026 ([ZIP 326](https://zips.z.cash/zip-0326)) |
| Sapling | The Sapling pool, but only from funds already in it, since NU8 on December 17, 2026 ([ZIP 219](https://zips.z.cash/zip-0219)) |
| Transparent | The transparent pool, where the payment is public |

[Ironwood](/zcash-tech/ironwood) is the current main shielded pool. It did not change address formats ([ZIP 229](https://zips.z.cash/zip-0229)), so the examples on this page, which were made before the upgrade, are still valid.

- **If your unified address has an Orchard receiver,** you can keep using it. Keep your wallet up to date so it can find payments that arrive in Ironwood.
- **If it has only transparent and Sapling receivers,** it cannot take a shielded payment from Ironwood funds. Get a new address with an Orchard receiver from an up-to-date wallet. ZIP 219 also advises wallets to leave Sapling receivers out of new unified addresses.

The older Orchard pool is spend-only. If your wallet still shows funds there, use its migration option to move them to Ironwood. The amount you move is public.

### Why similar addresses look so different

Before a unified address is written as text, its contents pass through a scrambling step called F4Jumble. A small change in the contents changes the whole string. That is why the five examples have nothing in common after `u1`, although they share receivers.

The scrambling hides nothing. Anyone can decode a unified address and read its receivers. If you give two people addresses that share a receiver, they can compare them and learn that both belong to you. Ask your wallet to generate a fresh address with new receivers for each person.

For the decoding steps, see [Unified Address (ZIP 316) Validation](/zcash-tech/unified-addresses).

## Visual / Analogy

Imagine a key ring with up to three keys, sealed inside an opaque box. You can guess from the size of the box how many keys are inside, but you cannot see which ones. Two boxes can look completely different and still hold a copy of the same key.

The box is the unified address, and the keys are its receivers.

## Common Mistakes

- **Judging privacy by the `u1` prefix.** The address may include a transparent receiver, and a payment to that receiver is public.
- **Expecting different strings to mean different wallets.** Unified addresses that look unrelated can hold the same receivers.
- **Looking for an Ironwood address.** Ironwood uses the Orchard receiver inside a unified address. A `u1` address looks the same as it did before the upgrade.

## Resources

- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 229: Version 6 Transaction Format](https://zips.z.cash/zip-0229), on Ironwood and address formats
- [ZIP 326: NU6.3 Consequences for Wallets](https://zips.z.cash/zip-0326) (Draft)
- [ZIP 219: Disabling Addition of New Value to the Sapling Chain Value Pool](https://zips.z.cash/zip-0219) (Draft status, active on Mainnet since NU8)
- [Orchard design notes: Keys and addresses](https://zcash.github.io/orchard/design/keys.html)
- [Transaction Privacy](https://medium.com/@hanh425/transaction-privacy-78f80f9f175e) by Hanh Huynh Huu, 2022

## Related Pages

- [Unified Addresses](/using-zcash/unified-addresses): how to use a unified address day to day.
- [Unified Addresses (technical)](/zcash-tech/unified-addresses): how the format is encoded and checked.
- [Zcash Addresses](/zero-to-zero-knowledge/zcash-addresses): a beginner's introduction to address types.
- [Ironwood](/zcash-tech/ironwood): the current main shielded pool and why it was created.
- [Shielded Pools](/using-zcash/shielded-pools): what each pool is for and its current status.
- [Orchard](/zcash-tech/orchard): the protocol behind the Orchard receiver.
