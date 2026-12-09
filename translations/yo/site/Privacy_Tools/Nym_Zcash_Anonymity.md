<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Àìdámọ̀ Mixnet fún Zcash

Zcash Púùlù (pool) Tí a dáàbò bò (shielded) máa ń fi iye owó, ẹni tó fi ránṣẹ́, àti ẹni tó gbà á pamọ́ lórí on-chain. Wọn kì í fi ipa ọ̀nà Nẹ́tíwọ́ọ̀kì (network) tó wà láàárín Àpò Owó (wallet) àti olupin lightwallet pamọ́. Mixnet Nym ń fi ààbò ipele Nẹ́tíwọ́ọ̀kì tó sọnù yẹn kún un. Gẹ́gẹ́ bí ìkéde Nym, ìsopọ̀ náà ti wà láàyè nínú àwọn Àpò Owó (wallet) tó ń ṣiṣẹ́ ní production (Zingo, Zkool).

> **Orísun:** [Bí Nym ṣe ń fi àìdámọ̀ kún àwọn Àpò Owó (wallet) Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Oṣù Kẹwàá 2026).

## Ohun tí a dáàbò bò

Nym ń pín àwọn packet Ìṣípò Owó (transaction) (tó sábà jẹ́ 7–15 KB ti data ìnáwó àti ZK proofs) sí àwọn packet Sphinx, ó sì ń darí wọn kọjá mixnet. Èyí:

- Ń fi IP ẹni tó ránṣẹ́ pamọ́ fún olupin lightwallet
- Ń da ìrìnàjò data pọ̀ mọ́ ti àwọn olumulo Nym míì
- Ń pèsè bíi 17 bits ti entropy ní àwọn ètò ìpilẹ̀, pẹ̀lú àkójọpọ̀ àìdámọ̀ tí a tọ́ka sí pé ó ju àwọn olumulo 100,000 lọ

Àwọn Ìsanwó (payment) àti ìbéèrè iye owó nínú Zingo v7 máa ń gba ipa ọ̀nà yìí ní ìpilẹ̀.

## Ohun tí a kò dáàbò bò

Ìmúṣiṣẹ́pọ̀ chain, àwọn ìbéèrè nullifier, gbígba àwọn Ìṣípò Owó (transaction), àti ìrìnàjò mempool ń lo ìsopọ̀ indexer déédéé lọ́wọ́lọ́wọ́. Àwọn metadata ìpele ẹ̀rọ tàbí ìpele ohun èlò tí kò sí nínú àwọn packet tí a da pọ̀ náà kò sí lábẹ́ ààlà iṣẹ́ Nym.

Tí àwòṣe ewu rẹ bá béèrè pé kí o fi ìrìnàjò ìmúṣiṣẹ́pọ̀ pamọ́, so Àpò Owó (wallet) tó ní mixnet abinibi pọ̀ mọ́ NymVPN ìpele ètò. Wo [Nym VPN](/guides/nym-vpn).

## Àwọn Àpò Owó

| Àpò Owó | Ipò | Àlàyé |
| --- | --- | --- |
| Zingo v7 | Ó wà láàyè, ìpilẹ̀ | `makers run-cli` so `nym-proxy` pọ̀ mọ́ ọn. Ìpàdé bẹ̀rẹ̀ láìsí ìsopọ̀; `--online`, `--remember-online`, tàbí `--server` ni yóò fúnni ní ìfọwọ́sí. |
| Zkool | Ó wà láàyè | Ìsopọ̀ mixnet abinibi. |
| Àwọn mìíràn | Nípasẹ̀ NymVPN | Darí Àpò Owó náà gba ipò Mixnet ìpele ètò kọjá. |

Àlàyé ìṣètò fún ipa ọ̀nà ìpele Àpò Owó wà ní [Darí Ìrìnàjò Àpò Owó Zcash Gba Mixnet Nym Kọjá](/guides/nym-mixnet-wallet-setup).

## Àwọn ìyípadà iyára

| Ipa ọ̀nà | Ìdádúró ìbátan | Dídapọ̀ | Àkíyèsí |
| --- | --- | --- | --- |
| Clearnet | 1× | Kò sí | Ìwọ̀n ìpilẹ̀ |
| Tor | ~3.7× | Kò sí (àwọn ìṣàn FIFO) | Alátakò kárí ayé ṣì lè so ìrìnàjò data pọ̀ mọ́ ara wọn |
| Mixnet Nym | ~12.5× (~3.4 s fún ìgbóhùnsáfẹ́fẹ́ kọ̀ọ̀kan) | Bẹ́ẹ̀ ni | Ó lọra jù, ó sì ní ààbò tó lágbára jù |

Bí iye àwọn olumulo Nym tó ń ṣàjọpín bá ṣe ń pọ̀ sí i, bẹ́ẹ̀ ni àìdámọ̀ ṣe ń pọ̀ sí i dáadáa ju fífi ìdádúró àfikún kún un lọ.

## Ìmọ́tótó ìpele ohun èlò: nym-swizzle-zcash

Ààbò ìpele Nẹ́tíwọ́ọ̀kì kò tó. Kódà pẹ̀lú mixnet tàbí VPN tó pé péré, olupin lightwallet ṣì lè so àwọn ìpàdé pọ̀ mọ́ ara wọn nípa wíwo àwọn àpẹẹrẹ ìpele ohun èlò:

- Sísopọ̀ àwọn ibi ìbẹ̀rẹ̀ ìmúṣiṣẹ́pọ̀: Àwọn oníbàárà máa ń tún ìmúṣiṣẹ́pọ̀ bẹ̀rẹ̀ láti `previous end + 1` gan-an, nítorí náà olupin lè so àwọn ìpàdé pọ̀ mọ́ ara wọn nípa gíga Búlọ́ọ̀kù (block) nìkan.
- Mímú ìmúṣiṣẹ́pọ̀ ṣẹ̀ṣẹ̀ parí kí a tó fi ránṣẹ́: Àwọn Àpò Owó máa ń mú ìmúṣiṣẹ́pọ̀ ṣẹ̀ṣẹ̀ parí kí wọ́n tó gbé Ìṣípò Owó jáde, èyí sì ń jẹ́ kí olupin lè so Ìṣípò Owó náà mọ́ ìpàdé ìmúṣiṣẹ́pọ̀ tó ṣáájú.

[`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) crate náà ń ṣe àgbékalẹ̀ ìlànà ìmọ́tótó pàtó fún Zcash tó ń bójú tó àwọn ọ̀ràn méjèèjì. Ó ṣàkójọpọ̀ àwọn primitive gbogbogbò `nym-swizzle` sínú ìlànà tó mọ̀ nípa chain fún àwọn light client.

### Àwọn ààyè ìmúṣiṣẹ́pọ̀ tí a ṣe àtúnwọ̀n

A máa ń fẹ̀ sí i àwọn ìbéèrè kí wọ́n bá grid gbogbo Nẹ́tíwọ́ọ̀kì mu, pẹ̀lú àwọn sẹ́ẹ̀lì tó tó ọjọ́ kan. A máa ń yí ìbẹ̀rẹ̀ sọ̀kalẹ̀, a sì máa ń yí òpin sókè. Àwọn ààyè náà jẹ́ ohun tí a lè pinnu tẹ́lẹ̀, wọ́n ń lọ sókè, wọn kò sì wọ inú ara wọn. Àwọn àyẹ̀wò reorg máa ń wà nínú ààyè tí a fẹ̀ sí i kí a má bà a fi ibi ìbẹ̀rẹ̀ gangan hàn. Àìdámọ̀ máa ń wá láti inú ìkọlù (ọ̀pọ̀ Àpò Owó máa ń fi àwọn ààlà kan náà hàn), kì í ṣe láti inú ariwo.

### Àwọn ìgbóhùnsáfẹ́fẹ́ tí a yà sọ́tọ̀

A máa ń dá ríránṣẹ́ Ìṣípò Owó dúró fún ìgbà díẹ̀ nípasẹ̀ exponential distribution (ìtumọ̀ àárín jẹ́ 144 Búlọ́ọ̀kù ≈ wákàtí 3, ààlà òkè jẹ́ 576 Búlọ́ọ̀kù ≈ wákàtí 12), èyí tó bá ìṣètò ìfàṣẹ́ránṣẹ́ ZIP 318 mu. Ìdádúró náà máa ń ju àkókò tí àwọn process sábà máa ń wà lọ, nítorí náà a máa ń tọ́jú àwọn ìṣètò náà. A kì í kọ́ Ìṣípò Owó náà títí di àkókò ìmúṣẹ́, nípa lílo tip tuntun. Ó yẹ kí ìmúṣiṣẹ́pọ̀ àti ìgbéjáde lo àwọn olupin ọ̀tọ̀ọ̀tọ̀.

Crate náà ń ṣí àwọn trait `BlockSource` àti `TxBroadcaster` payá, ó ń compile fún `wasm32-unknown-unknown`, kò sì ní network stack tirẹ̀. Wo àwọn docs [Nym fún API àti àpẹẹrẹ ní kíkún](https://nym.com/docs/developers/swizzle/zcash).

## Àwọn orísun

- [Bí Nym ṣe ń fi àìdámọ̀ kún àwọn Àpò Owó Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Oṣù Kẹwàá 2026
- [nym-swizzle-zcash: Ìlànà Ìmọ́tótó fún Light Client Zcash](https://nym.com/docs/developers/swizzle/zcash) — Àwọn Docs Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Darí Ìrìnàjò Àpò Owó Zcash Gba Mixnet Nym Kọjá](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
