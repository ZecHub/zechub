<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Zcash Agent Skills: AI Coding Agents ƒe Nyatakaka Yeye Zcash

[zcash-skills](https://github.com/zcashlabs/zcash-skills) nye agent skills siwo le open-source, eye woɖe wo ɖa tso [Zcash Labs](/zcash-organizations/zcash-labs) gbɔ. Skill nye `SKILL.md` faɛl si AI coding agent xlẽna hafi wòawɔ dɔ aɖe, eye ŋutinya kpui siwo sɔ gbɔ le egbɔ. Set sia li elabena model geɖewo srɔ̃ nu tso Zcash xoxowo me: wo ŋutɔ ƒe nya nu, "`zcashd` medze egɔme o, Orchard gaƒuƒoƒo la ʋu le NU6.3, eye Ironwood va nɔ teƒe esia, eye dev stack nye Zakura + lightwalletd/Zaino + `librustzcash`/`zakura-*` crates."

Ŋutinya sia ɖe nu si skills la ku ɖe ŋu, ale si woaɖo wo ɖe dɔ me, eye ale si wòle be wòalɔ̃ wo dzi la gblɔ. Eɖo ŋku repository la dzi abe late November 2026 ene (wogbugbɔ kpɔ skills la 26 November 2026). Projekt la ƒe [README](https://github.com/zcashlabs/zcash-skills#readme)e nye nu si wòle be wòade ŋu.

## TL;DR

- **Skills 14 le akpa eve me.** Etỹ 8 nye gbogbɔ̃ dɔwɔƒe (gakotokuwo, fexexe, light clients, protocol sewo, Zakura gaɣla dzesi, zcash.js SDK, Sprout trɔtrɔ, kple router si tia esi sɔ) eye 6 hã nye dɔ si wòawɔ le [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura) Regtest stack me.
- **Ɖo folder blibo la ɖe dɔ me.** Skills la ƒo nu kple wo nɔewo, eya ta ne ètsɔ wo dometɔ aɖewo ko la, routing la gbegblẽna.
- **Woɖo nyateƒe le table ɖeka me.** Nyawo siwo sɔ kple version kple ŋkekewo le [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), eye checker kple dɔwɔwɔ si wɔna zã sia zã ɖea skills text si mesɔ kple table la fia.
- **Kpɔ ŋkeke hafi nàxɔ nya aɖe.** Skills repo la gbugbɔ kpɔ nyateƒewo 26 November 2026, eye nuŋlɔŋlɔ si nye NU7 le dɔ me fifia. NU7 woɖe eme le Mainnet le block 3,543,405 dzi 6 November 2026 (kpɔ [NU7](/zcash-tech/nu7)). Image tags kple package versions ate ŋu atrɔ; kpɔ nu sia nu si ku ɖe height alo version ŋu.
- **MIT license le eŋu.** Branch si woɖo ɖo le eŋu nye `add-initial-skills`, menye `main` o.

## Skills la

| Skill | Nu si wòku ɖe ŋu |
|:--|:--|
| `zcash` | Ɖe egɔme teƒe si dɔ aɖe ɖoɖo le gakotoku, fexexe, light-client, ɣaɣla dzesi alo protocol me, alo teƒe si me mɔ̃ aɖe ƒe akpa si wɔe me le bɔbɔe o |
| `zcash-wallet` | Akɔntawo, seeds, kɔkɔɛwo, nukpɔsafuie, Unified Addresses, receiver tia kple ZIP 321 fexexe biabiawo |
| `zcash-payments` | Fexexe wo wɔ, wo se, woɖo ɖa, woagbugbɔ adɔwɔe eye woakpɔ wo dzi: input tia, ZIP 317 adzɔwo, nya kpuiawo, expiry, confirmation |
| `zcash-light-client` | Compact-block sync, birthdays, didienu didi, adzɔgbeɖeɖe treewo, reorgwo kple gakotoku ŋuŋɔgɔ le lightwalletd alo Zaino dzi |
| `zcash-protocol` | Consensus sewo, mɔ̃ ƒe sewo trɔtrɔ ƒe egɔme, gaɖoɖo ƒomevi (v5/v6), ɖaseɖigbalɛ kpɔkpɔ kple ɣaɣla dzesi validation |
| `zcashjs` | [`@zcashlabs/zcash.js`](/guides/zcash-js) SDK le Node.js kple browserwo dzi: ɖoɖonu nyabiasewo, local gakotokuwo, ɖoɖoɖa, shielding, PCZT signing |
| `zakura` | [Zakura](/zcash-tech/zakura-node) ɣaɣla dzesi blibo la zã alo ɖo eƒe kpekpeɖeŋu: zcashd compatibility mode, pruning kple snapshot, Regtest, eƒe experimental P2P v2 stack |
| `sprout-rescue` | Tsɔ Sprout ƒe ga siwo le xoxo la ɖe teƒe bubu kple zcashd ƒe migration dɔwɔnu (`z_setmigration`, `z_getmigrationstatus`) kple nuwo ƒe ʋuʋuɖi le eŋu (kpɔ [Sprout](/zcash-tech/sprout)) |
| `ths` kple Thus `ths-*` skills atɔ̃ | Trɔtrɔ siwo le Thus Spoke Zakura repository me: `ths` launcher, gakotoku server, ɖoɖowo ƒuƒopé, ŋutinya ƒe Docker kpɔkpɔ kple releases |

`zcash-*` skills la ŋlɔ wo be woawɔ dɔ kple ɣaɣla dzesi alo library si projekt aɖe zã. `ths-*` skills la ɖe repository ɖeka ko ŋu nya, eye projekt la gblɔ na agents be woakpɔ woƒe nɔnɔme kple repository la ŋutɔ ƒe `AGENTS.md` kple source.

Skill ɖesiaɖe ɖo se siwo agent ɖea to. Gɔmeɖoɖowo aɖewo tso gbogbɔ skills la me: Ɖo nɔnɔmeawo integer zatoshis me, eye zatsɔ ZEC si nàɖe fia ko; dze send si timeout ɖo abe nu si mekpɔ kpɔtɔ ene, eye wòle be wòakpɔ eƒe nɔnɔme me, menye failed be wòagbugbɔ adɔwɔe enumake o; ZIP 321 biabia si me le `req-` parameter si wònya o la nye nu si sɔ o; ZIP 317 ƒe adzɔ si woɖo ɖo le eŋu nye wallet policy, menye consensus se o.

## Ale si woaɖo ewo ɖe dɔ me

Fia repository la eye nàtsɔ `skills/` folder blibo la ɖo agent la ƒe skills directory me. README la ɖo teƒe eve si woate ŋu aɖo e:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Ne agent la xlẽa URL ko la, tsɔe ɖe [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). File sia ƒe etɔ la tsɔa mɔ na individual skills; e nye ƒoƒoɖe, menye skill ŋutɔ o. Wòate ŋu akpɔ skill set la le [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/) hã.

Ne èdi be yeawɔ skillwo ƒe kpɔkpɔ kple stack ŋutɔ, zã [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), Regtest nɔnɔme si woate ŋu atsɔ akpa (ɣaɣla dzesi, light wallet server, ɖoɖowo ƒuƒopé, ga suewo nanaƒe kple development gakotoku) si skills geɖe ŋlɔ le eŋu. ZecHub ƒe [Thus Spoke Zakura le Akash](/guides/thus-spoke-zakura-akash) la ɖe mɔ ɖeka si wòate ŋu atsɔ asubɔe fia.

## Ale si woawɔ nyateƒewo ŋu dɔ

Woma nɔa te ɖe nyawo siwo ate ŋu ava xoxo ŋu, abe mɔ̃ ƒe sewo ƒe heightwo, branch IDwo, image tags kple package versions ene, le table ɖeka me, `docs/versioned-facts.md`. Woƒe ɖesiaɖe le value, "verified" ŋkeke kple source. `python3 docs/check-facts.py` ɖea skills text si mewɔ ɖeka kple table la fia, eye `--upstream` hã tsoa table la sɔ kple upstream sources si ŋkɔ woɖe la. Dɔwɔwɔ si wokpɔa drift zã sia zã tsena ne womewɔ ɖeka o. Tso November 5, 2026 la, checker la xɔa GitHub sources siwo tso official Zcash organizations ko.

Esia ɖea skills text si mewɔ ɖeka kple table la fia, gake meɖea table si xoxo ɖe megbe le network ŋu o. Skills repo la gbugbɔ kpɔ nyateƒewo 26 November 2026, eye eɖo nuŋlɔŋlɔ fifia be NU7 le Mainnet dɔ me. Table ƒe snapshot tsitsiwo ɖe NU7 fia abe draft ene, eye woɖo Thus Spoke Zakura ɣaɣla dzesi image la ɖe `zakuracore/zakura:1.7.0` (Zakura ɖe 1.8.x ɖa le emegbe). Kpɔ nu sia nu si ku ɖe height, version alo mɔ̃ ƒe sewo trɔtrɔ ŋu le [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) kple [Network Upgrades](/start-here/network-upgrades) ŋuŋlɔ̃wo alo ZIPs hafi nàwɔ eŋu dɔ.

## Evaluationwo

Repository la ɖo [agent evaluations](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) ɖe eme, evɔ eyae menye fact checker la o. Source-nunana dɔwɔƒe etɔ le Thus Spoke Zakura ŋu, ɖesiaɖe kple kpɔkpɔ se eve, eye routing biabia 17 (ewoe wòle be wotia skill aɖe, eye 7 nye nu siwo ŋu wòmele be wòatia o). Woawɔ dɔ ɖesiaɖe zi eve le source si woɖo ɖe teƒe ɖeka dzi: zi ɖeka kple candidate skills, eye zi bubu me eƒe asi me, le read-only `codex exec` sessions yeye me kple model settings sɔ. README la yɔe be "skill loading ablation si woɖe eme, menye native automatic-invocation test o": Eɖea fia be skills la kpena ɖe dɔ ŋu ne woɖo wo ɖe dɔ me, menye be agent la dze wo ŋu le eŋutɔ me o.

## Nu si si woɖo anyi

- **Wo nye ɖoɖo kpekpeɖeŋu, menye seŋɔŋlɔ o.** [protocol specification](https://zips.z.cash/protocol/protocol.pdf) kple [ZIPs](https://zips.z.cash) nye nu siwo nye gbɔgbɔ. `SKILL.md` ŋutɔ ɖo nuxlɔ̃ɖi na agents be draft ZIP, gakotoku ƒe se si wozãna kple consensus se me tɔ̃a afɔ sɔ o.
- **Nu siwo le ɣeyiɣi ɖeka me.** Xlẽ "verified" ŋkekewo le nyateƒe table la. Skill si sɔ na release ɖeka ate ŋu masɔ o le mɔ̃ ƒe sewo trɔtrɔ si kplɔe yome.
- **Eƒe nu ku ɖe eŋu.** Skills 14 la me, 6 ku ɖe Thus Spoke Zakura ŋu. Projekt siwo woɖo ɖe Zebra, Zallet alo mobile SDKs dzi xɔa gbogbɔ skills la ko.

## Ŋutinya

`zcash-*` kple `ths-*` skills la dze egɔme tso [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills) eye woɖo wo sɔ kple Thus Spoke Zakura source yeye. Zcash Labs wɔ repository la 30 September 2026, kpe `zcashjs` kple `sprout-rescue` skills la ɖe eŋu le October, eye pull request si mewòwu na ShieldedScan explorer skill le eme.

## Ŋutinya Bubu Siwo Sɔ

- [Zcash Labs](/zcash-organizations/zcash-labs): organization si le skills la megbe, zcash.js kple Thus Spoke Zakura.
- [Zcash JS Developer Guide](/guides/zcash-js): SDK si `zcashjs` skill la ɖe nu tso eŋu.
- [Thus Spoke Zakura le Akash](/guides/thus-spoke-zakura-akash): Regtest stack si `ths-*` skills la ɖe eŋu la hosting.
- [Zakura Node](/zcash-tech/zakura-node): ɣaɣla dzesi blibo si `zakura` skill la ɖe nu tso eŋu.
- [Developer Resources](/start-here/developer-resources): Zcash developer dɔwɔnu ƒe mɔ ɖeɖe.

## Dɔwɔnu

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (repository)
- [Skill index site](https://zcashlabs.github.io/zcash-skills/)
- [Versioned facts table](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Agent evaluations](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Ŋuŋlɔŋlɔ yeye:** November 2026
