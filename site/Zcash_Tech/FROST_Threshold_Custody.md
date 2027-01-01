<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Threshold_Custody.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# FROST & Threshold Custody for Shielded ZEC

> For the full cryptographic details of the FROST protocol, see the [FROST technical page](FROST.md).

> [!WARNING]
> **FROST exit advisory — 23 December 2026.** The [Zcash Foundation advisory](https://zfnd.org/frost-on-zcash-stop-new-deployments-and-move-funds-out-of-frost-multisigs/) says not to build or create new Zcash FROST deployments and asks existing FROST multisig holders to move funds out now. The planned [ZIP 2005](https://zips.z.cash/zip-2005) recovery path does not cover FROST, and the [post-quantum Zcash work](https://github.com/zcash/pqzcash) is not expected to support FROST in the first shielded upgrade.
>
> If affected tools call a FROST address "quantum recoverable," that refers to superseded hybrid support that is not now planned for deployment. It does not make the funds safe to leave in FROST.
>
> **Do not create a new FROST group.** Use the exact exit-capable wallet release that currently holds the group for the final threshold spend, unless that tool's own deprecation notice requires a documented newer build. Do not assume a newer release retains FROST or that it can recover an unavailable share.

This page preserves background on FROST threshold custody, but it is not a recommendation to deploy it. It records the trade-offs and a low-risk exit procedure for existing holders.

---

## TL;DR

- **FROST** lets a group of keyholders collectively control a shielded Zcash address without any single person holding the full private key.
- A **t-of-n** threshold means: t people must co-sign to spend; any t-1 or fewer cannot move the funds alone.
- Transactions look like any other shielded transaction — no on-chain footprint revealing that threshold signing was used.
- This is fundamentally different from transparent multisig (which is public on-chain and Zcash has long supported) — FROST works inside the shielded pool.
- It's useful for DAOs, exchanges, custody services, joint savings, and team treasuries — anywhere a single point of key failure is unacceptable.

---

## What is FROST in plain language?

Imagine three business partners each hold a piece of a key. To spend from their shared wallet, any two of the three must agree and co-sign. The resulting transaction looks identical to a regular individual send — no observer can tell from the blockchain that multiple people were involved.

That example describes the old protocol only. **It is not a recommendation to create or keep a 2-of-3 FROST group.** Existing holders should coordinate one final withdrawal.

FROST (**Flexible Round-Optimized Schnorr Threshold Signatures**) is the cryptographic protocol that makes this possible for shielded Zcash. It was created by Chelsea Komlo (University of Waterloo / Zcash Foundation) and Ian Goldberg.

The key properties:

- **Threshold**: only t-of-n signers need to participate (e.g. 2-of-3, 3-of-5)
- **Shielded**: works inside the Orchard privacy pool — amounts, sender, and receiver stay private
- **Indistinguishable**: the final signature looks like any other Zcash shielded transaction
- **Non-custodial**: no single party ever holds the full key — not even the coordinator

---

## When should you use threshold custody?

Threshold custody makes sense when **losing one key or one person should not mean losing the funds**.

| Situation | Why threshold custody helps |
|-----------|----------------------------|
| **DAO or team treasury** | No single admin can drain funds unilaterally; requires consensus |
| **Exchange or custodian** | Distributes key risk across security zones or employees |
| **Personal cold storage (with trusted family)** | Historical only: the old 2-of-3 model was resilient to one unavailable signer, but FROST is no longer a deployment recommendation |
| **Escrow** | Historical only: buyer, seller, and arbitrator could each hold a share, but new FROST escrows must not be created |
| **High-value grant disbursement** | ZCG-style: requires multiple independent signers before paying out |
| **Developer key management** | Prevent insider threat — no single engineer can drain a protocol fund |

You probably **don't** need threshold custody for a personal wallet you control alone, small amounts, or situations where the added coordination overhead outweighs the risk reduction.

---

## How does it differ from transparent multisig?

Zcash has long supported transparent multisig — multiple keys required to spend from a t-address. But transparent multisig has a significant privacy cost: **the multisig structure, all public keys, and all signers are visible on the blockchain**.

FROST solves this by operating inside the shielded pool:

| | Transparent multisig | FROST threshold (shielded) |
|--|---------------------|--------------------------|
| Pool | Transparent (public) | Orchard (shielded) |
| Signers visible on-chain | Yes — all public keys exposed | No — indistinguishable from a single-signer spend |
| Amounts visible | Yes | No |
| Coordination required | On-chain script | Off-chain round of communication |
| Privacy | None | Full shielded privacy |

---

## Trade-offs and limitations

FROST is powerful, but it comes with real trade-offs you should understand before using it:

### Coordination overhead
Signers must be online simultaneously (or nearly so) to complete a signing round. If your t signers are spread across time zones or unreliable connections, spending requires coordination that a solo wallet doesn't.

### No signing if quorum is unavailable
If enough keyholders are unavailable (sick, traveling, unresponsive), funds are temporarily unspendable. A 2-of-3 arrangement may be more resilient than 2-of-2, but that resilience does not override the exit advisory.

### Key generation ceremony
Setting up FROST requires a distributed key generation (DKG) ceremony where all n participants are online together. This is a one-time event, but it must be done carefully — if participants are compromised during DKG, security is undermined.

### Tooling is still maturing
FROST for shielded Zcash is relatively new. The IETF standard (draft-irtf-cfrg-frost) is mature, but wallet integrations are limited. Expect some rough edges compared to a standard single-key wallet.

### Recovery complexity
Losing a shard is not the end of the world (that's the point of the threshold), but recovery plans must be documented in advance. Who holds backups? What happens if two shards are lost simultaneously?

---

## Who is building with FROST on Zcash?

### Zcash Foundation — frost.zfnd.org
The Zcash Foundation has shipped a working FROST implementation and a demo site. This is the reference implementation used for testing and development.

### Ywallet FROST Demo
Ywallet had an early FROST demo integration, walked through in the [Ywallet FROST Demo guide](/guides/Ywallet_FROST_Demo). Ywallet is no longer maintained and will not be updated for Ironwood, so read the guide as background rather than something to run today. Zkool, from the same developer, is the maintained successor and lists FROST multisig among its features.

### ZecHub Hackathon 2026 — FROST Track Projects

The FROST track was the most competitive at ZecHub Hackathon 2026. Notable projects:

- **ZecVault** — 2-of-3 shielded escrow settled on mainnet (FROST threshold)
- **Steward** — threshold custody for shielded Zcash with a recovery-focused UX

### Coinbase
Coinbase built a production FROST implementation for their threshold signing systems (for Bitcoin), with modifications that remove the preprocessing stage and distribute the aggregator role among all participants. Their experience validates FROST's security model at production scale.

---

## How a signing session works (simplified)

1. **Setup (once):** All n participants run a distributed key generation (DKG) ceremony. Each gets a private shard; a shared public key is derived. No party knows the full private key.

2. **Coordinate signers:** When a spend is needed, a coordinator (who can be one of the signers) collects commitments from t participants who are willing to sign.

3. **Round 1:** Each participating signer generates a nonce and broadcasts a commitment (public, non-sensitive).

4. **Round 2:** Each participating signer computes their partial signature using their private shard and broadcasts it.

5. **Aggregation:** The coordinator combines the t partial signatures into one final Schnorr signature — indistinguishable on-chain from a single-party signature.

6. **Broadcast:** The transaction is broadcast to the Zcash network as normal.

If any signer sends a bad partial signature, the protocol identifies them and aborts (they are excluded from future sessions). Coordination happens off-chain — the blockchain only sees the final transaction.

---

## Exit destinations and trade-offs

Choose exactly one destination for the final FROST withdrawal. Neither option preserves both shared control and shielded privacy:

| Destination | What you keep | What you give up |
|---|---|---|
| **Regular Ironwood account with a single spending key** | Shielded privacy and the standard ZIP 2005 recovery design for regular Ironwood accounts | Shared control; any one spending-key holder can move the funds |
| **Post-quantum transparent multisig / Bonsai-based address, where supported** | Shared control and the rule that several signers approve each spend | Privacy; address, amounts and balance are public |

Do not send to a transparent destination unless the wallet has been verified to support the required post-quantum transparent multisig flow. Also do not assume that every wallet with an ordinary transparent multisig feature supports Bonsai-based post-quantum multisig.

## Low-risk exit checklist

**Last verified: 2027-01-01**. This verification checked the Zcash Foundation advisory, the public destination references, and repository release/status references. It is **not** a claim that a live mainnet or testnet FROST withdrawal was executed against every affected wallet.

1. **Identify the affected group and freeze changes.** Record the FROST wallet/application name, exact release/build, network, group address, threshold, signer list, and the person responsible for coordination. Confirm with the tool's release/deprecation notes whether that exact build still supports a FROST exit. Do not create another FROST group or change its threshold during the exit.
2. **Confirm quorum and recovery material.** Contact every signer and confirm their share is available and that they can complete the wallet's signing flow. FROST has no standard single seed phrase to reconstruct the group key; a missing signer or share can leave the funds frozen. Preserve the wallet's documented public-key package, viewing-key material and share backups as instructed by that wallet, using the existing release.
3. **Choose a destination and verify support.** Prefer a regular Ironwood account if privacy matters most. Choose a post-quantum transparent multisig / Bonsai flow only if the wallet and destination both support it and shared control matters more than privacy.
4. **Run a test before sweeping.** On testnet, or with a deliberately small amount on mainnet if testnet is unavailable, send a small transfer from the FROST group to the intended destination. Verify the destination's balance, the required signers, the transaction ID and (for transparent multisig) the public on-chain structure. Repeat the test for the exact wallet build, network and signer devices that will handle the full withdrawal.
5. **Sweep and verify.** After the test succeeds, perform the final withdrawal in a coordinated session with the same threshold and the exact destination. Confirm the full destination balance and transaction ID, then verify that the FROST balance is zero.
6. **Retire the group.** Stop accepting deposits to the FROST address, archive the audit record and backups, and do not reuse the group for another withdrawal or deposit.

### Affected-tool status at the last documentation check

| Tool/project | Status note |
|---|---|
| Zkool | Zkool 6.37.0 is the exact release observed in this repository's documentation, while newer repository reporting mentions 6.39.0. Zkool is a maintained successor to Ywallet. Check the exact installed build's deprecation/support and exit-capable status; verify the FROST exit flow before sweeping rather than assuming that either version is safe by name. |
| OpenPGP Wallet / `frost-zec` | Named by the advisory; `frost-zec` is documented here as a prototype. Treat its key/share storage and exit flow as unverified for real funds until the exact build and a testnet or small-value check are completed. |
| Zafe | Named by the advisory and documented as a mainnet beta in ZecHub's 2026 ecosystem reporting. No exact Zafe version was observed as an independently verified FROST withdrawal build; check the application's current deprecation/exit notice and require a test first. |
| Konclave | Konclave 0.16.0 was observed in ZecHub's 2026 reporting. No exact Konclave build was independently verified here for FROST withdrawal; check the application's current deprecation/exit notice and require a test first. |
| Foundation `frost-client` / `frost-tools` | Unsupported experimental tooling. Do not use a test or production withdrawal based on an assumed supported build; use the existing wallet release that holds the FROST group and verify the exit path. |
| Legacy Ywallet | Ywallet is no longer maintained and cannot follow Ironwood mainnet. Its demo remains reference-only; do not attempt to recover or sweep a real balance with it. |

If a tool's current release differs from the versions above, record the exact application version and build/checksum, and repeat the test. No version/status note here replaces the holder's own test.

## Choosing your threshold parameters

| Setup | Resilience | Risk |
|-------|-----------|------|
| 1-of-1 | No resilience — single point of failure | Key loss = permanent loss |
| 2-of-2 | Must have both signers — no fault tolerance | One unavailable = frozen funds |
| 2-of-3 | One shard can be lost or unavailable | Lower security margin than 3-of-5; no longer a current deployment recommendation |
| 3-of-5 | Two shards can be lost; strong security | More coordination overhead |
| 3-of-7 | Institutional-grade; tolerates two failures | High coordination cost |

Do not use this table to select a new FROST deployment. It is historical context only; the current recommendation is to exit existing FROST groups.

---

## Related Pages

- [FROST — Technical Deep Dive](FROST.md) — cryptographic details of the protocol (DKG, signing rounds, security proofs)
- [Ywallet FROST Demo Guide](/guides/Ywallet_FROST_Demo) — background, Ywallet is no longer maintained
- [Viewing Keys](Viewing_Keys.md) — read-only access to shielded addresses (complementary to threshold custody)
- [Zcash Shielded Assets](Zcash_Shielded_Assets.md) — FROST is also key infrastructure for ZSA issuance

## Resources

- [FROST research paper (Komlo & Goldberg, 2020)](https://eprint.iacr.org/2020/852.pdf)
- [IETF FROST draft standard (draft-irtf-cfrg-frost)](https://datatracker.ietf.org/doc/draft-irtf-cfrg-frost/)
- [Zcash Foundation FROST implementation](https://frost.zfnd.org)
- [Chelsea Komlo — What are Threshold Signatures? (Zcon3)](https://youtu.be/cAfTTfblzoU?t=110)
- [Coinbase — Threshold Digital Signatures](https://www.coinbase.com/blog/threshold-digital-signatures)
- [ROAST — Robust Async Schnorr Threshold Signatures (Blockstream)](https://eprint.iacr.org/2022/550.pdf)
