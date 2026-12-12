<a href="https://github.com/ZecHub/zechub/edit/main/site/Zcash_Community/Zcash_Builder_Activation_Kit.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Builder Activation Kit

A reusable, education-first kit for community facilitators running introductory Zcash privacy sessions or technical builder workshops. Adapt the examples and pace to your audience; participation, wallet setup, and follow-up are always optional.

## Purpose and safety defaults

This kit supports learning about financial privacy, Zcash, and ways to keep learning or contribute. It is not financial, investment, tax, or legal advice.

- Never ask participants to disclose a recovery phrase, private key, wallet balance, or other secret. Do not collect, photograph, or enter these into a form, shared screen, chat, or AI tool.
- Do not require participants to create a wallet, acquire ZEC, or make a transaction.
- Use a simulator, prepared screenshots, or testnet for demonstrations. Do not use production funds or expose credentials during a group exercise.
- Explain privacy properties and limitations accurately. Avoid claims that any tool or transaction makes a person completely anonymous.
- Make questions, exercises, feedback, and follow-up opt-in. Offer a way to participate without speaking or using a personal device.
- Obtain explicit consent before taking or publishing photos, recordings, or identifiable quotes.

## Learning outcomes

**Foundations (participants can):**

1. Say who can see what in a transparent and a fully shielded payment.
2. Explain why a recovery phrase is never shared.
3. Spot a likely scam message and choose a safe next step.

**Builder session (participants can):**

1. Say what the exercise reads, changes and sends.
2. Complete one lab, or explain it after observing.
3. Tell encoding apart from encryption, or a proposal apart from a merge.

## Choose a length

| Length | Run |
|---|---|
| 30 minutes | Safety notice (3), who sees what card game (15), scam spotting (8), next steps (4) |
| 60 minutes | The foundations session below |
| 90 minutes | The builder session below |

## 60-minute privacy and Zcash foundations session

| Time | Activity |
|---|---|
| 00–05 | Welcome and safety notice |
| 05–10 | Entry quiz (anonymous) |
| 10–18 | Why privacy matters, and what Zcash is |
| 18–33 | Card game: who sees what |
| 33–40 | Zero-knowledge proofs and shielded pools |
| 40–50 | Recovery phrases and scam spotting |
| 50–55 | Exit quiz (same questions) |
| 55–60 | Questions and optional next steps |

### Plain explanations

**Zcash** is a digital currency with its own blockchain. It supports transparent transactions, which are public, and shielded transactions, which encrypt details.

**Zero-knowledge proof:** a way to show that a statement is true without revealing the secrets behind it. In a shielded payment, the network checks that the sender is allowed to spend and that no value was created from nothing, without seeing sender, recipient or amount. Analogy (imperfect): proving you know a door's code by opening it while nobody sees the keypad.

| Public observer sees | Transparent | Fully shielded |
|---|---|---|
| A transaction happened, time, fee | Yes | Yes |
| Sender and recipient addresses | Yes | No |
| Amount sent | Yes | No |
| Memo | No memo field | Encrypted |

Moving value into or out of a shielded pool reveals the amount crossing and any transparent address involved.

### Card game: who sees what (15 minutes, offline)

1. Form groups of three: sender, receiver, public observer.
2. Play the transparent, shielded and crossing rounds with the printed cards. Swap roles each round.
3. After each round, the observer states what they learned.
4. Discuss: what could still leak outside the chain?

### Scam spotting (7 minutes)

Groups read the fictional messages in the printables, name the warning signs and choose a safe action. One message has no scam sign.

## 90-minute hands-on builder or technical session

Choose one lab below and one learning objective. Labs A and B need no wallet, funds, or production network access. Lab C is optional and should only be run with a facilitator-verified testnet setup. State in advance what participants need and provide an observe-only option.

| Time | Activity | Facilitator checkpoints |
|---|---|---|
| 00–10 | Welcome, learning objective, and safety defaults | State that participation is optional and no one should share secrets or use production funds. Confirm the demo is isolated from mainnet credentials and funds. |
| 10–25 | Concept and architecture walkthrough | Explain the concept before opening tools. Pause for questions and check that participants can describe what the exercise will and will not do. |
| 25–35 | Lab orientation | Review the steps, materials, and safety boundaries. Give participants an equivalent observe-only path. |
| 35–65 | Guided exercise | Work through the selected lab. Pause at checkpoints; invite questions without sharing keys, personal account details, or private logs. |
| 65–80 | Apply or reflect | Participants can extend the exercise, review a documentation change, or discuss what they learned. Do not require a live transaction or public submission. |
| 80–90 | Recap and optional builder off-ramp | Share relevant developer documentation, ZecHub contribution paths, and open bounties. Explain that bounty participation is separate and voluntary. |

### Safe demo preparation

- Write down the exercise boundary: what it reads, changes, and sends, if anything.
- Prefer mock data, a local simulator, or testnet. Prepare a facilitator-controlled demo as a fallback.
- Remove credentials, recovery phrases, personal account data, and wallet identifiers from terminal output, screenshots, recordings, and shared materials.
- Never ask participants to paste secrets or sensitive data into an AI tool, browser extension, or untrusted application.
- If an exercise unexpectedly requires real funds, a mainnet account, or a secret, stop and redesign it before continuing.

### Lab A: Review and propose a small documentation fix

**Goal:** Learn the contribution workflow by making one small, reviewable change to English documentation. This lab does not require Zcash, a wallet, or a translation.

**Facilitator prep:** Choose a real, small documentation issue and verify the correct fix in advance. Do not send participants hunting for broken links to change speculatively. If there is no verified issue, use a clearly labelled practice copy and do not open a PR for a no-op.

**Setup checklist (send to participants beforehand)**

- A GitHub account you can sign in to
- Git 2.23 or newer (`git --version`), needed for `git switch`
- Git name and email configured
- Push authentication tested (GitHub CLI, SSH key or token)

If any item is missing, pair up or observe.

**Steps**

1. On GitHub, fork [ZecHub/zechub](https://github.com/ZecHub/zechub) to your own account.
2. Clone your fork and create a topic branch. Replace `YOUR-USERNAME` with your GitHub username:

   ```sh
   git clone https://github.com/YOUR-USERNAME/zechub.git
   cd zechub
   git switch -c workshop/docs-fix
   ```

3. Open only the facilitator-assigned Markdown file. Make the smallest correction, and preserve its existing meaning and formatting.
4. Review the change before publishing:

   ```sh
   git diff --check
   git diff -- site/path/to/assigned-file.md
   git status --short
   ```

5. If the diff contains only the intended change, stage and commit that file:

   ```sh
   git add site/path/to/assigned-file.md
   git commit -m "docs: fix verified workshop issue"
   git push -u origin workshop/docs-fix
   ```

6. Open a pull request from your fork's `workshop/docs-fix` branch to `ZecHub/zechub`'s `main` branch. Describe what changed and how you verified it. A facilitator may instead demonstrate this final step.

**Checkpoint:** The participant can explain the change, show a focused diff, and identify the target repository and branch for review. A pull request is a proposal, not an automatic merge or bounty approval.

**Safety and scope:** Never paste credentials into chat or share a token. Do not edit `main` directly. Avoid translation as a first exercise: translated pages have additional source and manifest requirements in the [translation workflow](https://github.com/ZecHub/zechub/blob/main/docs/translation-contributor-workflow.md).

### Lab B: Inspect a ZIP-321 payment request and memo

**Goal:** Read a payment request as structured data and decode its sample memo locally. No wallet, network connection, address lookup, or transaction is needed.

**Materials:** Python 3, or the facilitator can run the short decoding snippet while participants inspect the fields. Use the first valid example in [ZIP 321](https://zips.z.cash/zip-0321):

```text
zcash:ztestsapling10yy2ex5dcqkclhc7z7yrnjq2z6feyjad56ptwlfgmy77dmaqqrl9gyhprdx59qgmsnyfska2kez?amount=1&memo=VGhpcyBpcyBhIHNpbXBsZSBtZW1vLg&message=Thank%20you%20for%20your%20purchase
```

**Steps**

1. Identify the URI scheme (`zcash:`), the sample testnet Sapling address, and the query fields: `amount`, `memo`, and `message`.
2. Note that `amount=1` requests 1 ZEC and `message` is display text. The `memo` value is base64url text, not ciphertext.
3. Decode the sample memo locally with Python's standard library:

   ```python
   import base64

   value = "VGhpcyBpcyBhIHNpbXBsZSBtZW1vLg"
   padding = "=" * (-len(value) % 4)
   print(base64.urlsafe_b64decode(value + padding).decode("utf-8"))
   ```

   Expected output:

   ```text
   This is a simple memo.
   ```

4. Discuss the distinction between the payment-request URI and a transaction: reading or decoding this sample does not send anything. A ZIP-321 memo parameter is only valid for an address that supports memos; transparent addresses do not.
5. For a protocol follow-up, read the [ZIP-316 Unified Address overview](https://zips.z.cash/zip-0316). A Unified Address can bundle receivers; its encoded string is intentionally opaque and cannot be reliably decoded by visually inspecting its characters.

**Checkpoint:** Participants can distinguish the URI's amount, display message, and memo; explain that base64url is an encoding rather than encryption; and describe why this sample must not be used to send a real payment.

### Builder levels

| Level | Task |
|---|---|
| 1 | Lab A: documentation fix |
| 2 | Starter repo: parse and validate a payment request until tests pass |
| 3 | Mini project: add multiple-payment support with tests, following ZIP 321 |

### Optional Lab C: Observe a testnet payment flow

**Goal:** Understand the screens and decisions in a shielded payment flow without using mainnet or requiring participants to create wallets.

**Run this only if** the facilitator has verified a wallet version that explicitly supports the chosen testnet flow, confirmed it is disconnected from mainnet funds and credentials, and tested the demo in advance. Wallet network support changes; do not assume a wallet supports testnet just because it supports Zcash.

1. Prefer a facilitator-controlled testnet wallet and prepared screenshots or a recording. Do not ask participants to disclose, project, message, or submit their own addresses.
2. If demonstrating a request, create it using the wallet's documented testnet workflow and a testnet-only receiver. Never substitute a mainnet receiver into test material.
3. Walk through recipient, amount, memo, network, and final confirmation screens. Pause before any broadcast and explain that sending is not required for the learning objective.
4. Only broadcast a transaction if the facilitator has independently verified the network and all participants have explicitly agreed to watch the testnet demonstration. It must not involve production funds.
5. Stop if the wallet's network is unclear, the flow asks for a recovery phrase, a secret would be exposed, or the demo would use mainnet. Switch to prepared screenshots.

**Checkpoint:** Participants can describe the confirmation checks and identify where they would stop rather than expose a secret or proceed on the wrong network.

## Downloadable workshop packs

- [Download the Participant Pack (ZIP)](https://raw.githubusercontent.com/ZecHub/zechub/refs/heads/main/site/Zcash_Community/Builder_Activation_Kit_Resources/Zcash_Activation_Kit_Participant_Pack.zip) — participant handout, activities, and starter coding exercise.
- [Download the Facilitator Pack (ZIP)](https://raw.githubusercontent.com/ZecHub/zechub/refs/heads/main/site/Zcash_Community/Builder_Activation_Kit_Resources/Zcash_Activation_Kit_Facilitator_Pack.zip) — facilitator guide, slides, cheat sheet, answer key, and coding solutions. **Facilitator-only:** do not distribute this pack to participants; share the Participant Pack instead.

## Presentation deck

[Download the Activation Kit slide deck (PPTX)](https://raw.githubusercontent.com/ZecHub/zechub/refs/heads/main/site/Zcash_Community/Builder_Activation_Kit_Resources/activation-kit.pptx). The Facilitator Pack also includes the deck and a PDF export. Use the deck alongside the activities, FAQ, and run-of-show below; this guide retains the supporting facilitation and safety instructions. **Facilitator resource:** share the Participant Pack with attendees, not the Facilitator Pack.

## Facilitator FAQ and hard questions

These are short educational answers, not legal, financial, or product advice. For claims that can change—especially law, exchange availability, and wallet support—check current primary sources for the participant's jurisdiction before the session.

### “Is Zcash banned on exchanges?”

There is no single worldwide answer. Exchange support and legal treatment can differ by platform, country, and date. Do not say that Zcash is universally banned or universally available. Check the relevant regulator and the exchange's current terms for the specific jurisdiction; this session cannot determine whether a person may use a service.

### “What is the difference between transparent, Sapling, Orchard, and Ironwood?”

Transparent activity is publicly visible. Sapling is a shielded protocol and pool. Orchard is a later shielded protocol. Ironwood is a newer pool built on the Orchard protocol, activated with NU6.3 on 28 July 2026. The old Orchard pool takes no new value; funds can leave it. See [ZIP 258](https://zips.z.cash/zip-0258).

### “Did my address change with Ironwood?”

Ironwood reuses Orchard receivers, so a wallet that supports it delivers payments for an Orchard receiver into Ironwood. Update your wallet and check its documentation before acting. See [ZIP 326](https://zips.z.cash/zip-0326) (draft).

### “What changed with NU7?”

NU7 activated on 6 November 2026 (UTC). Among other changes it shortened target block spacing from 75 to 25 seconds. See [ZIP 259](https://zips.z.cash/zip-0259).

### “Is a Unified Address just one kind of address?”

A Unified Address can bundle receivers for different protocols into one encoded string so compatible sender software can choose a supported receiver. The string is intentionally opaque: do not infer its receiver types just by looking at it. See [ZIP 316](https://zips.z.cash/zip-0316).

### “How does Zcash privacy differ from Monero or mixers?”

They are not interchangeable designs. Zcash supports both transparent and shielded transaction pools; users and wallets choose how to use supported features. Monero uses a different protocol and privacy model. A mixer is a separate service or technique, not a Zcash pool, and brings its own technical, privacy, and legal risks. Avoid ranking systems or promising anonymity; compare current protocol documentation for a deeper discussion.

### “Do I need to run a full node?”

Not necessarily to learn about Zcash or use every wallet. Some wallets use a lightwallet service or another remote infrastructure; running a full node is a separate choice and may be useful for particular technical, verification, or infrastructure goals. Wallet architecture and trust trade-offs vary—check the wallet's documentation.

### “Does shielded mean nobody can ever learn anything about a payment?”

No system should be described as providing perfect anonymity. Shielded protocols protect transaction details according to the protocol, but user behavior, wallet choices, counterparties, network access, and information shared outside the chain can still matter. Do not make absolute privacy claims.

### “Is the memo in a payment link encrypted?”

Not necessarily. In a ZIP-321 URI, the `memo` parameter is base64url-encoded so it can be represented in the URI; base64url is not encryption. A wallet uses a memo in a supported shielded payment flow. Do not put sensitive personal information in a sample or public request.

### “Can I share my viewing key with someone?”

A viewing key can grant access to transaction information within its scope; it is not the same as a spending key, but it is still sensitive. Do not share it in a workshop or send it to someone who does not need it. Follow the wallet's documentation and understand exactly what information the key exposes before sharing it.

### “Can I recover a wallet if I lose the recovery phrase?”

Recovery depends on whether a valid backup or another supported recovery method exists. There is no universal support desk that can recreate a lost secret. Wallet-specific instructions matter. Never give a recovery phrase to someone offering to recover funds.

### “Where can I buy ZEC or which wallet should I use?”

This workshop does not recommend investments, exchanges, or products. Availability, legality, and wallet features vary and change. Consult current official documentation and local requirements, and make independent decisions. You can participate in this session without acquiring ZEC or installing a wallet.

## Facilitator run-of-show

### Before

- Set the learning objective, audience, session length, and optional participation paths.
- Test slides, links, audio/video, and the isolated demo environment.
- Check current Zcash terminology and technical claims against reliable, current sources.
- Keep any registration fields minimal, optional where possible, and clear about purpose and retention.
- Prepare an observe-only alternative and a plan to stop a demo if it crosses its stated safety boundary.

### During

- Read the educational-purpose and safety notice at the start.
- Do not ask for or display keys, recovery phrases, balances, addresses, or identifiable wallet/account data.
- Invite questions without pressuring anyone to speak, install software, share personal stories, or transact.
- Pause if a participant appears to be exposing sensitive data; do not repeat or capture it.

### After

- Share resource links and a voluntary feedback form that does not request wallet or financial identifiers.
- Record only aggregate outcomes and anonymized themes using the template below.
- Confirm consent before sharing any photo, recording, quote, or recap that could identify someone.
- Keep any internal expense evidence under the organization’s normal access and retention rules; do not publish receipts containing personal information.

### Offline and low-bandwidth fallback

Prepare a version of the session that does not depend on venue Wi-Fi:

- Save the slide text as a local Markdown file and export or print a PDF copy before the session.
- Pre-download sanitized screenshots and any guide pages needed for the workshop. Check that they contain no personal data, live wallet addresses, or credentials.
- Bring a printed agenda, key safety points, and the short URLs for further reading. QR codes can be a convenience, but they do not make an online page available offline; provide the relevant local copy as well.
- Lab A requires GitHub access to submit a real pull request. If the network is unavailable, use a local practice copy to review a diff and explain the PR steps; do not claim that a change was submitted.
- Lab B works offline once its ZIP 321 sample and decoder snippet are saved locally.
- For Lab C, use prepared screenshots or a recording. Do not try to improvise a network-dependent wallet demo.

## Measuring learning

Use the same five questions before and after (see printables). Collect them without names. Report the number of responses and the average score out of 5, before and after. With very small groups, do not publish individual results.

## Troubleshooting

| Problem | Try |
|---|---|
| `git: 'switch' is not a git command` | Update Git, or use `git checkout -b workshop/docs-fix` |
| Push asks for a password and fails | GitHub does not accept account passwords for Git. Use GitHub CLI, SSH or a token, privately |
| `Permission denied` on push | Run `git remote -v` and check you cloned your fork |
| `python3` not found | Try `python` or `py` on Windows |
| No internet | Use Lab B or the starter repo from the offline bundle |

## Privacy-conscious session record

Use this as an aggregate record, not an attendee roster. Avoid publishing details that could identify a participant, especially for a small session.

```text
Session date:
Region (broad area only, if appropriate):
Format: introductory / technical
Session length:
Registration count (if collected):
Aggregate attendance count and counting method:
Learning objective:
Questions or themes (paraphrased; remove identifying details):
Quiz responses and average score, before / after:
Number opting into follow-up (optional):
Number opting into contributor/bounty information (optional):
Photo/recording/quote consent checked before publication: yes / no / not applicable
Schedule or venue changes (non-identifying):
```

Do not include names, contact details, wallet addresses, balances, transaction IDs, recovery phrases, private keys, or raw attendee comments. Keep contact details needed for an explicitly requested follow-up separate from this record, restrict access, and delete them when no longer needed.

### Optional internal expense and variance notes

When expenses apply, record categories, amounts, variance from the plan, and whether required evidence is held. Store receipts securely according to the responsible organization’s process. Do not put receipts, payment identifiers, or personal details in a public recap.

## Localization and adaptation

This page is the canonical English source. Adapt examples and delivery to the audience without changing the technical facts or safety boundaries. Before publishing a translation, have a reviewer fluent in the target language check accuracy, tone, terminology, links, and safety instructions. Follow the [translation contributor workflow](https://github.com/ZecHub/zechub/blob/main/docs/translation-contributor-workflow.md).

| Hosts must adapt | Hosts must keep unchanged |
|---|---|
| Local fiat and payment examples, without recommending an investment, exchange, or product | Cryptographic explanations and claims about how Zcash works |
| Mobile-first or desktop assumptions, accessibility, and the equipment participants can reasonably use | Recovery phrase, private key, and other secret-handling rules |
| Offline and low-bandwidth materials, pacing, and locally relevant examples | The educational-only, non-custodial stance: no custody, collection, or handling of participant funds or secrets |
| Local language, idioms, and culturally appropriate examples | Safety warnings and verified official download, documentation, and verification URLs; do not substitute unofficial mirrors |

Official links should still be checked before each session so outdated or moved destinations can be corrected to the current official source. Translations may clarify phrasing, but must not weaken a safety instruction or change a technical claim.

## Further reading

- [ZIP 258: NU6.3 (Ironwood)](https://zips.z.cash/zip-0258)
- [ZIP 259: NU7](https://zips.z.cash/zip-0259)
- [ZecHub wallet list](https://zechub.wiki/wallets), check Ironwood and NU7 support before any demo
- [Mnemonic Seed Phrases](/zero-to-zero-knowledge/mnemonic-seed-phrases) — recovery phrase concepts and safety
- [Developer Resources](https://zechub.wiki/developers) — technical learning paths
- [ZecHub Hackathon Builder’s Guide](/glossary-and-faqs/zechub-hackathon-builders-guide) — builder resources; this kit’s workshop demos remain testnet/simulator-first
- [Zcash Global Ambassadors](/zcash-community/zcash-global-ambassadors) — community and outreach context
- [Help Build ZecHub](/contribute/help-build-zechub) — contribution pathways
- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [ZIP 321: Payment Request URIs](https://zips.z.cash/zip-0321)
- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf)