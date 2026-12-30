<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Agent Skills: Current Zcash Knowledge for AI Coding Agents

[zcash-skills](https://github.com/zcashlabs/zcash-skills) is an open-source set of agent skills published by [Zcash Labs](/zcash-organizations/zcash-labs). A skill is a `SKILL.md` file that an AI coding agent reads before it works on a task, with longer reference notes beside it. This set exists because most models learned an older Zcash. Its README lists what changed: `zcashd` has halted, the Orchard pool was sealed at NU6.3 in favor of Ironwood, NU7 and NU8 are live on Mainnet, and the dev stack is Zakura, lightwalletd or Zaino, and the `librustzcash` and `zakura-*` crates.

This page summarises what the skills cover, how to install them and how far to trust them. It follows the repository as of 29 December 2026 (README last verified 17 December 2026). The project's [README](https://github.com/zcashlabs/zcash-skills#readme) is the reference.

## TL;DR

- **15 skills in two groups.** Nine general ones (wallets, payments, light clients, protocol rules, NU8 Bonsai payments, the Zakura node, the zcash.js SDK, old Sprout funds, and a router that picks the right one) and six for working inside the [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest stack.
- **Install the whole folder.** The skills link to each other, so copying only some of them breaks the routing.
- **Facts are tracked in one table.** Version- and date-sensitive claims live in [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), and a checker plus a nightly job flag skill text that disagrees with it.
- **Check dates before you rely on them.** The README was last verified on 17 December 2026 and records that NU7 and NU8 are live. Rows in the facts table carry their own dates, some from October 2026. NU7 activated on Mainnet at block 3,543,405 on 6 November 2026 (see [NU7](/zcash-tech/nu7)). Image tags and package versions can still drift; re-check anything height- or version-related.
- **MIT licensed.** The default branch is `add-initial-skills`, not `main`.

## The skills

| Skill | What it covers |
|:--|:--|
| `zcash` | The starting point when a task crosses wallet, payment, light-client, node or protocol boundaries, or when it is unclear which layer owns it |
| `zcash-wallet` | Accounts, seeds, keys, viewing keys, Unified Addresses, receiver selection and ZIP 321 payment requests |
| `zcash-payments` | Building, signing, sending, retrying and tracking payments: input selection, ZIP 317 fees, memos, expiry, confirmation |
| `zcash-light-client` | Compact-block sync, birthdays, note discovery, commitment trees, reorgs and wallet recovery against lightwalletd or Zaino |
| `zcash-protocol` | Consensus rules, network-upgrade activation, transaction formats (v5/v6/v7), proof verification and node validation |
| `zcash-nu8-bonsai` | NU8 Bonsai post-quantum transparent payments: keys, recipients, Unified Address receivers, signature budgets, consent and payment evidence |
| `zcashjs` | The [`@zcashlabs/zcash.js`](/guides/zcash-js) SDK on Node.js and in browsers: chain queries, local wallets, sending, shielding, PCZT signing |
| `zakura` | Running or integrating the [Zakura](/zcash-tech/zakura-node) full node: zcashd compatibility mode, pruning and snapshots, Regtest, its experimental P2P v2 stack |
| `sprout-rescue` | What to tell someone who still holds Sprout funds. Since NU7 nobody can spend or move them, so treat any offer to do it for you as a scam. Keep `wallet.dat` safe and offline (see [Sprout](/zcash-tech/sprout)) |
| `ths` and five `ths-*` skills | Changes inside the Thus Spoke Zakura repository: the `ths` launcher, the wallet server, the dashboard, live Docker verification and releases |

The `zcash-*` skills are written to work with whatever node or library a project uses. The `ths-*` skills describe one repository, and the project tells agents to confirm their behaviour against that repository's own `AGENTS.md` and source.

Each skill states rules an agent tends to get wrong. A few examples from the general skills: keep amounts in integer zatoshis and format ZEC only for display; treat a send that timed out as an unknown outcome to reconcile, not a failure to retry blindly; a ZIP 321 request with an unknown `req-` parameter is invalid as a whole; ZIP 317's conventional fee is wallet policy, not a consensus rule.

## Installing

Clone the repository, then copy the whole `skills/` folder into your agent's skills directory. `mkdir -p` creates that directory if you do not have one yet. For Claude Code, for all your projects:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/
```

For one project, with an agent that reads `.agents/skills/` (the README says "Devin-compatible agents"), stay in the `zcash-skills` folder and replace `/path/to/your-project` with your project's folder:

```bash
mkdir -p /path/to/your-project/.agents/skills
cp -r skills/* /path/to/your-project/.agents/skills/
```

For an agent that reads a URL instead, point it at [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). That root file routes to the individual skills; it is an entry point, not a skill on its own. The same skill set is browsable at [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

To try the skills against a real stack, run [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), the disposable Regtest environment (node, light wallet server, dashboard, faucet and development wallet) that several skills are written around. ZecHub's [local guide](/guides/thus-spoke-zakura-local) installs it with one command, without Docker, and [Thus Spoke Zakura on Akash](/guides/thus-spoke-zakura-akash) shows one way to host it. Release 0.5.1 (15 December 2026) runs NU7 but not NU8, so you can't try what `zcash-nu8-bonsai` covers on it yet.

## How the facts are kept current

Claims that go stale, such as upgrade heights, branch IDs, image tags and package versions, are kept in one table, `docs/versioned-facts.md`, each with a value, a "verified" date and a source. `python3 docs/check-facts.py` reports any skill text that contradicts the table, and `--upstream` also compares the table against the upstream sources it names. A nightly drift workflow fails on either kind of mismatch. Since November 5, 2026 the checker accepts GitHub sources only from official Zcash organisations.

This catches skill text that disagrees with the table, but not a table that has fallen behind the network. The README was last verified on 17 December 2026. On 29 December, `check-facts.py --upstream` reported three values behind their sources, among them the Zakura release (1.10.1 in the table, 1.11.0 upstream), and could not check the Thus Spoke Zakura node image. Check anything height-, version- or upgrade-related against the [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) and [Network Upgrades](/start-here/network-upgrades) pages or the ZIPs before you act on it.

## Evaluations

The repository includes [agent evaluations](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) separate from the fact checker. There are three source-investigation tasks on Thus Spoke Zakura, each with four review criteria, and seventeen routing requests (ten that should pick a given skill and seven near misses that should not). Each task is run twice on the same pinned source, once with the candidate skills and once without, in fresh read-only `codex exec` sessions with the same model settings. The README calls this "an explicit skill-loading ablation, not a native automatic-invocation test": it measures whether the skills help once loaded, not whether an agent finds them on its own.

## Limits

- **They are guidance, not a specification.** The [protocol specification](https://zips.z.cash/protocol/protocol.pdf) and the [ZIPs](https://zips.z.cash) remain the authority. The root `SKILL.md` itself warns agents that a draft ZIP, a wallet convention and a consensus rule carry different weight.
- **Snapshot in time.** Read the "verified" dates in the facts table. A skill that is right for one release can be wrong after the next network upgrade.
- **Narrow on purpose.** Six of the fifteen skills are specific to Thus Spoke Zakura. Projects built on Zebra, Zallet or the mobile SDKs get the general skills only.

## History

The `zcash-*` and `ths-*` skills were seeded from [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) and updated against the current Thus Spoke Zakura source. Zcash Labs created the repository on September 30, 2026, and added the `zcashjs` and `sprout-rescue` skills in October and `zcash-nu8-bonsai` in December. A proposed ShieldedScan explorer skill was closed without being merged in November.

## Related Pages

- [Zcash Labs](/zcash-organizations/zcash-labs): the organisation behind the skills, zcash.js and Thus Spoke Zakura.
- [Zcash JS Developer Guide](/guides/zcash-js): the SDK the `zcashjs` skill covers.
- [Thus Spoke Zakura on Akash](/guides/thus-spoke-zakura-akash): hosting the Regtest stack the `ths-*` skills describe.
- [Zakura Node](/zcash-tech/zakura-node): the full node the `zakura` skill covers.
- [Developer Resources](/start-here/developer-resources): the wider map of Zcash developer tools.

## Resources

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repository)
- [Skill index site](https://zcashlabs.github.io/zcash-skills/)
- [Versioned facts table](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Agent evaluations](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Last updated:** December 2026
