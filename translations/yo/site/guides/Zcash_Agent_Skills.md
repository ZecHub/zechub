<a href="https://github.com/zechub/zechub/edit/main/site/guides/Zcash_Agent_Skills.md" target="_blank">
<img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojú-ewé"/>
</a>

# Zcash Ọgbọ́n Iṣẹ́ Aṣojú: Ìmọ̀ Zcash Tó Wà Lọ́wọ́lọ́wọ́ fún Àwọn Aṣojú Kódì AI

[zcash-skills](https://github.com/zcashlabs/zcash-skills) jẹ́ àkójọpọ̀ ọgbọ́n iṣẹ́ aṣojú orísun-ṣíṣí tí [Zcash Labs](/zcash-organizations/zcash-labs) tẹ̀ jáde. Ọgbọ́n iṣẹ́ jẹ́ fáìlì `SKILL.md` kan tí aṣojú kódì AI máa ń ka kí ó tó ṣiṣẹ́ lórí iṣẹ́ kan, pẹ̀lú àwọn àkọsílẹ̀ ìtọ́kasí tó gùn lẹ́gbẹ̀ẹ́ rẹ̀. Àkójọpọ̀ yìí wà nítorí pé ọ̀pọ̀lọpọ̀ àwọn àwòṣe kọ́ láti inú Zcash àtijọ́ kan: gẹ́gẹ́ bí ọ̀rọ̀ tirẹ̀, “`zcashd` ti di ohun àtijọ́, a ti di Orchard Púùlù mọ́ ní NU6.3 láti fi Ironwood rọ́pò rẹ̀, àti pé àkójọpọ̀ irinṣẹ́ Olùdàgbàsókè Sọ́fítíwè jẹ́ Zakura + lightwalletd/Zaino + àwọn crate `librustzcash`/`zakura-*`.”

Ojú-ewé yìí ṣe àkótán ohun tí àwọn ọgbọ́n iṣẹ́ náà bo, bí a ṣe lè fi wọ́n sí ẹ̀rọ àti bí a ṣe lè gbẹ́kẹ̀ lé wọn tó. Ó tẹ̀lé ibi ìpamọ́ náà gẹ́gẹ́ bí ó ti rí ní òpin oṣù kọkànlá 2026 (ìjẹ́rìí òtítọ́ àwọn ọgbọ́n iṣẹ́ náà ṣẹ̀ṣẹ̀ wáyé ní 26 Oṣù kọkànlá 2026). [README](https://github.com/zcashlabs/zcash-skills#readme) iṣẹ́ náà ni ìtọ́kasí pàtàkì.

## TL;DR

- **14 ọgbọ́n iṣẹ́ ní ẹgbẹ́ méjì.** Mẹ́jọ tó wọ́pọ̀ (Àpò Owó, ìsanwó, light client, àwọn òfin ìlànà, nódù Zakura, SDK zcash.js, ìṣípadà Sprout, àti olùdarí tó yan èyí tó yẹ) àti mẹ́fà fún iṣẹ́ nínú àkójọpọ̀ Regtest [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura).
- **Ẹ̀dà gbogbo àpò náà sí ẹ̀rọ.** Àwọn ọgbọ́n iṣẹ́ náà ń tọ́ka sí ara wọn, nítorí náà dídà ẹ̀dà díẹ̀ péré yóò ba ìdarí wọn jẹ́.
- **A ń tọ́pinpin àwọn òtítọ́ sínú tábìlì kan.** Àwọn ìsọfúnni tó lè yí padà pẹ̀lú ẹ̀dà àti ọjọ́ wà nínú [`docs/versioned-facts.md`](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md), ẹ̀rọ àyẹ̀wò àti iṣẹ́ alẹ́ kan sì ń sàmì sí ọ̀rọ̀ inú ọgbọ́n iṣẹ́ tí kò bá tábìlì náà mu.
- **Ṣàyẹ̀wò àwọn ọjọ́ kí o tó gbẹ́kẹ̀ lé wọn.** Ibi ìpamọ́ àwọn ọgbọ́n iṣẹ́ náà ṣẹ̀ṣẹ̀ jẹ́rìí àwọn òtítọ́ rẹ̀ ní 26 Oṣù kọkànlá 2026, ó sì ti kọ sílẹ̀ dáadáa pé NU7 wà lórí Mainnet. NU7 bẹ̀rẹ̀ sí ṣiṣẹ́ lórí Mainnet ní Búlọ́ọ̀kù 3,543,405 ní 6 Oṣù kọkànlá 2026 (wo [NU7](/zcash-tech/nu7)). Àwọn àmì àwòrán àti àwọn ẹ̀dà package ṣì lè yí padà; tún ṣàyẹ̀wò ohunkóhun tó ní í ṣe pẹ̀lú gíga Búlọ́ọ̀kù tàbí ẹ̀dà.
- **A fún un ní MIT ní ìwé-àṣẹ.** Ẹ̀ka àkọ́kọ́ ni `add-initial-skills`, kì í ṣe `main`.

## Àwọn ọgbọ́n iṣẹ́

| Ọgbọ́n iṣẹ́ | Ohun tí ó bo |
|:--|:--|
| `zcash` | Ibẹ̀rẹ̀ fún iṣẹ́ tó kan Àpò Owó, ìsanwó, light client, nódù tàbí ìlànà, tàbí nígbà tí kò bá ṣe kedere ìpele wo ló ní iṣẹ́ náà |
| `zcash-wallet` | Àwọn àkáǹtì, àwọn irúgbìn, àwọn kọ́kọ́rọ́, viewing keys, Àwọn Àdírẹ́sì Àpapọ̀, yíyan olùgbà àti àwọn ìbéèrè ìsanwó ZIP 321 |
| `zcash-payments` | Ṣíṣe, fífi ọwọ́ sí, rírán, gbìyànjú lẹ́ẹ̀kansi àti títọpinpin ìsanwó: yíyan ohun ìṣàfilọ́lẹ̀, Owó Nẹ́tíwọ́ọ̀kì ZIP 317, àwọn Ọ̀rọ̀ Ìfiránṣẹ́, àkókò ìparí, ìjẹ́rìí |
| `zcash-light-client` | Ìmúṣiṣẹpọ̀ compact-block, àwọn ọjọ́ ìbẹ̀rẹ̀, rírí Ẹyọ-owó, àwọn igi commitment, àwọn ìyípadà ẹ̀wọ̀n àti gbígba Àpò Owó padà nípa lílo lightwalletd tàbí Zaino |
| `zcash-protocol` | Àwọn òfin Ìfohùnṣọ̀kan, ìmúṣiṣẹ́ Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì, àwọn ìṣètò ìṣípò owó (v5/v6), ìjẹ́rìí proof àti ìfọwọ́sí nódù |
| `zcashjs` | SDK [`@zcashlabs/zcash.js`](/guides/zcash-js) lórí Node.js àti nínú ẹ̀rọ aṣàwárí: àwọn ìbéèrè chain, àwọn Àpò Owó agbègbè, rírán owó, fífi owó pamọ́, fífi ọwọ́ sí PCZT |
| `zakura` | Ṣíṣiṣẹ́ tàbí ṣíṣe àfọwọ́sowọ́pọ̀ pẹ̀lú Nódù Kíkún [Zakura](/zcash-tech/zakura-node): ipò ìbámu zcashd, pípa díẹ̀ lára ìwífún ìtàn rẹ̀ àti àwọn àwòrán ìpamọ́, Regtest, àkójọpọ̀ P2P v2 ìdánwò rẹ̀ |
| `sprout-rescue` | Gbigbe owó Sprout àtijọ́ nípa lílo irinṣẹ́ ìṣípadà ti zcashd (`z_setmigration`, `z_getmigrationstatus`) àti àṣàyàn ìṣòro ìfihàn Gbangba (wo [Sprout](/zcash-tech/sprout)) |
| `ths` àti ọgbọ́n iṣẹ́ `ths-*` márùn-ún | Àwọn ìyípadà nínú ibi ìpamọ́ Thus Spoke Zakura: ohun ìfilọ́lẹ̀ `ths`, olupin Àpò Owó, Pẹpẹ Àfihàn, ìjẹ́rìí Docker lásìkò àti àwọn ìtújáde |

A kọ àwọn ọgbọ́n iṣẹ́ `zcash-*` kí wọ́n lè ṣiṣẹ́ pẹ̀lú nódù tàbí ìkàwé èyíkéyìí tí iṣẹ́ akanṣe bá lò. Àwọn ọgbọ́n iṣẹ́ `ths-*` ṣàlàyé ibi ìpamọ́ kan pàtó, iṣẹ́ akanṣe náà sì sọ fún àwọn aṣojú láti fi ìwà wọn wé `AGENTS.md` àti kóòdù orísun ibi ìpamọ́ yẹn fún ìmúdájú.

Ọgbọ́n iṣẹ́ kọ̀ọ̀kan sọ àwọn òfin tí aṣojú máa ń ṣàṣìṣe lé lórí. Àpẹẹrẹ díẹ̀ láti inú àwọn ọgbọ́n iṣẹ́ tó wọ́pọ̀: pa iye mọ́ gẹ́gẹ́ bí odidi zatoshi, kí o sì ṣètò ZEC fún ìfihàn nìkan; ka ìránṣẹ́ owó tó ti kọjá àkókò dúró sí àbájáde tí a kò mọ̀ tó yẹ kí a ṣe ìṣọ̀kan rẹ̀, kì í ṣe ìkùnà tó yẹ kí a tún gbìyànjú láìrònú; ìbéèrè ZIP 321 tó ní paramita `req-` tí a kò mọ̀ kò bófin mu lápapọ̀; Owó Nẹ́tíwọ́ọ̀kì àṣà ti ZIP 317 jẹ́ ìlànà Àpò Owó, kì í ṣe òfin Ìfohùnṣọ̀kan.

## Fífi sí ẹ̀rọ

Ṣe clone ibi ìpamọ́ náà, kí o sì da gbogbo àpò `skills/` kọ sínú àkójọ ọgbọ́n iṣẹ́ aṣojú rẹ. README náà fúnni ní ibi méjì:

```bash
git clone https://github.com/zcashlabs/zcash-skills.git
cd zcash-skills
cp -r skills/* ~/.claude/skills/   # user-wide, Claude Code
cp -r skills/* .agents/skills/     # per-project, Devin-compatible agents
```

Fún aṣojú tó máa ń ka URL dípò, tọ́ka sí [`https://zcashlabs.github.io/zcash-skills/SKILL.md`](https://zcashlabs.github.io/zcash-skills/SKILL.md). Fáìlì gbòngbò yẹn tọ́ka sí àwọn ọgbọ́n iṣẹ́ kọ̀ọ̀kan; ó jẹ́ ojú-ọ̀nà ìbẹ̀rẹ̀, kì í ṣe ọgbọ́n iṣẹ́ fúnra rẹ̀. A tún lè ṣàwárí àkójọpọ̀ ọgbọ́n iṣẹ́ kan náà ní [zcashlabs.github.io/zcash-skills](https://zcashlabs.github.io/zcash-skills/).

Láti dán àwọn ọgbọ́n iṣẹ́ náà wò lórí àkójọpọ̀ iṣẹ́ gidi, ṣiṣẹ́ [Thus Spoke Zakura](https://github.com/zcashlabs/thus-spoke-zakura), àyíká Regtest ìgbàlódé tí a lè sọnù (nódù, olupin light wallet, Pẹpẹ Àfihàn, faucet àti Àpò Owó ìdàgbàsókè) tí a ṣe àwọn ọgbọ́n iṣẹ́ mélòó kan yíká rẹ̀. Ìtọ́sọ́nà ZecHub [Thus Spoke Zakura lórí Akash](/guides/thus-spoke-zakura-akash) ṣàfihàn ọ̀nà kan láti gbàgbé e sí orí olupin.

## Bí a ṣe ń jẹ́ kí àwọn òtítọ́ wà lọ́wọ́lọ́wọ́

A ń tọ́jú àwọn ìsọfúnni tó lè di àtijọ́, bí gíga ìmúdójúìwọ̀n, àwọn ID ẹ̀ka, àwọn àmì àwòrán àti àwọn ẹ̀dà package, sínú tábìlì kan ṣoṣo, `docs/versioned-facts.md`, ọ̀kọ̀ọ̀kan pẹ̀lú iye kan, ọjọ́ “ìjẹ́rìí” àti orísun kan. `python3 docs/check-facts.py` máa ń ròyìn ọ̀rọ̀ inú ọgbọ́n iṣẹ́ èyíkéyìí tó tako tábìlì náà, `--upstream` sì tún máa ń fi tábìlì náà wé àwọn orísun òkè tí ó dárúkọ. Ṣíṣiṣẹ́ àyẹ̀wò ìyàtọ̀ alẹ́ ń kùnà bí ìyapa èyíkéyìí bá wà. Láti Oṣù kọkànlá 5, 2026 ẹ̀rọ àyẹ̀wò náà gba àwọn orísun GitHub kìkì láti ọ̀dọ̀ àwọn àjọ Zcash tí a fọwọ́ sí.

Èyí ń rí ọ̀rọ̀ inú ọgbọ́n iṣẹ́ tó tako tábìlì náà, ṣùgbọ́n kò rí tábìlì tó ti sẹ́yìn sí nẹ́tíwọ́ọ̀kì. Ibi ìpamọ́ àwọn ọgbọ́n iṣẹ́ náà ṣẹ̀ṣẹ̀ jẹ́rìí àwọn òtítọ́ rẹ̀ ní 26 Oṣù kọkànlá 2026, ó sì ti kọ sílẹ̀ báyìí pé NU7 wà lórí Mainnet. Àwọn àwòrán tábìlì àtijọ́ ṣì ṣàpèjúwe NU7 gẹ́gẹ́ bí àkọsílẹ̀ àkọ́kọ́, wọ́n sì fi àwòrán nódù Thus Spoke Zakura mọ́lẹ̀ sí `zakuracore/zakura:1.7.0` (Zakura ti tú 1.8.x sílẹ̀ láti ìgbà náà). Ṣàyẹ̀wò ohunkóhun tó ní í ṣe pẹ̀lú gíga Búlọ́ọ̀kù, ẹ̀dà tàbí ìmúdójúìwọ̀n lòdì sí àwọn ojú-ewé [NU7](/zcash-tech/nu7), [Zakura Node](/zcash-tech/zakura-node) àti [Network Upgrades](/start-here/network-upgrades) tàbí àwọn ZIP kí o tó ṣiṣẹ́ lórí rẹ̀.

## Àyẹ̀wò

Ibi ìpamọ́ náà ní [àwọn àyẹ̀wò aṣojú](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md) tó yàtọ̀ sí ẹ̀rọ àyẹ̀wò òtítọ́. Iṣẹ́ ìwádìí orísun mẹ́ta ló wà lórí Thus Spoke Zakura, ọ̀kọ̀ọ̀kan pẹ̀lú àwọn ìlànà àyẹ̀wò mẹ́rin, àti àwọn ìbéèrè ìdarí mẹ́tàdínlógún (mẹ́wàá tó yẹ kí ó yan ọgbọ́n iṣẹ́ kan àti méje tó jọra ṣùgbọ́n tí kò yẹ kí ó yan). A máa ń ṣiṣẹ́ iṣẹ́ kọ̀ọ̀kan lẹ́ẹ̀mejì lórí orísun kan náà tí a ti pinnu, lẹ́ẹ̀kan pẹ̀lú àwọn ọgbọ́n iṣẹ́ tó ń díje àti lẹ́ẹ̀kan láìsí wọn, nínú àwọn ìpàdé `codex exec` tuntun tí a kò lè kọ sí, pẹ̀lú ètò àwòṣe kan náà. README náà pè é ní “àyẹ̀wò ìyọkúrò ìrùmọ́ra ọgbọ́n iṣẹ́ ní kedere, kì í ṣe àyẹ̀wò ìpè ara-ẹni tí ó wà ní ìbílẹ̀”: ó ń díwọ̀n bóyá àwọn ọgbọ́n iṣẹ́ náà ń ṣèrànwọ́ lẹ́yìn tí a ti rù wọ́n sínú iṣẹ́, kì í ṣe bóyá aṣojú lè rí wọn fúnra rẹ̀.

## Ààlà

- **Ìtọ́sọ́nà ni wọ́n, kì í ṣe àlàyé òfin.** [àlàyé òfin ìlànà](https://zips.z.cash/protocol/protocol.pdf) àti [ZIPs](https://zips.z.cash) ṣì jẹ́ aláṣẹ. `SKILL.md` gbòngbò fúnra rẹ̀ kìlọ̀ fún àwọn aṣojú pé àkọsílẹ̀ àkọ́kọ́ ZIP, àṣà Àpò Owó àti òfin Ìfohùnṣọ̀kan kò ní agbára kan náà.
- **Àwòrán ìgbà kan.** Ka àwọn ọjọ́ “ìjẹ́rìí” tó wà nínú tábìlì òtítọ́. Ọgbọ́n iṣẹ́ tó tọ́ fún ìtújáde kan lè ṣàṣìṣe lẹ́yìn Ìmúdójúìwọ̀n Nẹ́tíwọ́ọ̀kì tó kàn.
- **A mọ̀ọ́mọ̀ fi ààlà sí i.** Mẹ́fà lára ọgbọ́n iṣẹ́ mẹ́rìnlá jẹ́ pàtó fún Thus Spoke Zakura. Àwọn iṣẹ́ akanṣe tó dá lórí Zebra, Zallet tàbí SDK alágbèéká ń rí àwọn ọgbọ́n iṣẹ́ tó wọ́pọ̀ nìkan.

## Ìtàn

A mú àwọn ọgbọ́n iṣẹ́ `zcash-*` àti `ths-*` jáde láti inú [amiabix/zcash-and-ths-skills](https://github.com/amiabix/zcash-and-ths-skills), a sì ṣe àtúnṣe wọn nípa lílo orísun Thus Spoke Zakura tó wà lọ́wọ́lọ́wọ́. Zcash Labs dá ibi ìpamọ́ náà sílẹ̀ ní Oṣù Kẹsán 30, 2026, ó fi àwọn ọgbọ́n iṣẹ́ `zcashjs` àti `sprout-rescue` kún un ní Oṣù Kẹwàá, ó sì ní ìbéèrè ìfàmọ́ra sí ibi ìpamọ́ tó ṣí sílẹ̀ fún ọgbọ́n iṣẹ́ olùṣàwárí ShieldedScan.

## Àwọn Ojú-ewé Tó Jọmọ́

- [Zcash Labs](/zcash-organizations/zcash-labs): àjọ tó wà lẹ́yìn àwọn ọgbọ́n iṣẹ́ náà, zcash.js àti Thus Spoke Zakura.
- [Zcash JS Developer Guide](/guides/zcash-js): SDK tí ọgbọ́n iṣẹ́ `zcashjs` ń ṣàlàyé.
- [Thus Spoke Zakura lórí Akash](/guides/thus-spoke-zakura-akash): gbígbà àkójọpọ̀ Regtest tí àwọn ọgbọ́n iṣẹ́ `ths-*` ṣàlàyé sí orí olupin.
- [Zakura Node](/zcash-tech/zakura-node): Nódù Kíkún tí ọgbọ́n iṣẹ́ `zakura` ń ṣàlàyé.
- [Developer Resources](/start-here/developer-resources): àwòrán tó gbòòrò sí i ti àwọn irinṣẹ́ Olùdàgbàsókè Sọ́fítíwè Zcash.

## Àwọn Ohun Èlò Ìtọ́kasí

- [zcashlabs/zcash-skills](https://github.com/zcashlabs/zcash-skills) (ibi ìpamọ́)
- [Ojú-ewé atọ́ka ọgbọ́n iṣẹ́](https://zcashlabs.github.io/zcash-skills/)
- [Tábìlì òtítọ́ tó ní ẹ̀dà pàtó](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/docs/versioned-facts.md)
- [Àwọn àyẹ̀wò aṣojú](https://github.com/zcashlabs/zcash-skills/blob/add-initial-skills/evals/README.md)
- [zcashlabs/thus-spoke-zakura](https://github.com/zcashlabs/thus-spoke-zakura)

**Ìgbà ìmúdójúìwọ̀n tó kẹ́yìn:** Oṣù kọkànlá 2026
