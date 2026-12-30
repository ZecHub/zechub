# ZAP1 Ìlànà Ìmúdájú

ZAP1 jẹ́ kí ohun èlò kan lè fi hàn pé ohun kan ṣẹlẹ̀, bíi ìtẹ̀jáde ètò kan, Ìsanwó kan tàbí gbígbé owó lọ, láìṣí àwọn àlàyé rẹ̀ payá. A máa ń dá àwọn ìṣẹ̀lẹ̀ pọ̀ mọ́ hash sínú igi Merkle kan, a sì máa ń kọ gbòǹgbò igi náà nìkan sí Zcash, nínú Ọ̀rọ̀ Ìfiránṣẹ́ Tí a dáàbò bò kan. Ẹnikẹ́ni tó bá ní proof lè ṣàyẹ̀wò rẹ̀ lòdì sí chain náà. Àwọn dátà ìṣẹ̀lẹ̀ náà máa ń wà ní àṣírí.

> **Ipò:** ZAP1 jẹ́ iṣẹ́ orísun-ṣíṣí ti ẹlòmíràn ṣe, kì í ṣe ìlànà Zcash tí a ti tẹ́wọ́ gbà. Àkọ́kọ́ àkànṣe rẹ̀ ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), ṣì wà ní ìpele àyẹ̀wò ní Oṣù kọkànlá ọdún 2026.

## Bí ó ṣe ń ṣiṣẹ́

1. **Forúkọsílẹ̀ àwọn irú ìṣẹ̀lẹ̀.** Olùṣiṣẹ́ kan máa ń ṣàlàyé àwọn ìṣẹ̀lẹ̀ tó nífẹ̀ẹ́ sí (ìtẹ̀jáde ètò, Ìsanwó, gbígbé owó lọ), ó sì máa ń fi wọ́n ránṣẹ́ sí àpẹẹrẹ ZAP1 tirẹ̀.
2. **Dá hash ìṣẹ̀lẹ̀ kọ̀ọ̀kan.** Gbogbo ìṣẹ̀lẹ̀ máa ń di ewé kan, tí a dá hash rẹ̀ pẹ̀lú domain-separated BLAKE2b-256, a sì máa ń fi àwọn ewé kún igi Merkle kan.
3. **Fi gbòǹgbò náà sílẹ̀ gẹ́gẹ́ bí àmì ìtọ́kasí.** Nígbà tí iye ààlà bá pé, a máa ń ṣàkọsílẹ̀ gbòǹgbò náà gẹ́gẹ́ bí Ọ̀rọ̀ Ìfiránṣẹ́ `ZAP1:09`, a sì máa ń fi ránṣẹ́ nínú Ìṣípò Owó Orchard Tí a dáàbò bò.
4. **Ṣàyẹ̀wò.** Ẹnikẹ́ni tó bá ní hash ewé lè tẹ̀lé ọ̀nà láti ewé dé gbòǹgbò, àti dé àmì ìtọ́kasí on-chain, láìgbẹ́kẹ̀lé olùṣiṣẹ́ náà.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Olùṣiṣẹ́ kọ̀ọ̀kan máa ń ṣiṣẹ́ àpẹẹrẹ tirẹ̀, pẹ̀lú àwọn kọ́kọ́rọ́, igi àti àmì ìtọ́kasí tirẹ̀. Kò sí ohun tí a ń pín láàárín àwọn olùṣiṣẹ́.

## Àwọn ànímọ́ pàtàkì

- **Kò so mọ́ ohun èlò kan pàtó:** Olùṣiṣẹ́ Zcash èyíkéyìí lè ṣàlàyé àwọn irú ìṣẹ̀lẹ̀ àti àwọn ọ̀rọ̀ àdáni tirẹ̀.
- **Ó ń dáàbò bo Àṣírí:** A kọ́kọ́ ń dá hash àwọn àlàyé ìṣẹ̀lẹ̀, nítorí náà àwọn hash nìkan ló dé ọ̀dọ̀ chain náà.
- **A lè ṣàyẹ̀wò rẹ̀ lọ́tọ̀:** Ṣíṣàyẹ̀wò proof nílò àkójọpọ̀ proof àti àǹfààní sí chain nìkan; kò nílò ohunkóhun láti ọ̀dọ̀ olùṣiṣẹ́ náà.
- **Ó ń lọ sí ọ̀nà ZIP 302:** Ọ̀rọ̀ Ìfiránṣẹ́ `ZAP1:09` lọ́wọ́lọ́wọ́ jẹ́ ọ̀nà ìgbà díẹ̀. Ète tí a sọ ni láti forúkọsílẹ̀ ìmúdájú náà gẹ́gẹ́ bí irú àkóónú [ZIP 302](https://zips.z.cash/zip-0302) lẹ́yìn tí ZIP náà bá parí.

## Ohun tó wà lọ́wọ́lọ́wọ́

| Apá | Àwọn àlàyé |
|---|---|
| Ìmúlò àpẹẹrẹ | Rust, tí a fún ní ìwé-àṣẹ MIT |
| SDK ìṣàyẹ̀wò | Crate Rust lórí crates.io, pẹ̀lú ìkọ́lé WASM |
| SDK JavaScript | A tẹ̀ jáde lórí npm |
| Olùtúpalẹ̀ Ọ̀rọ̀ Ìfiránṣẹ́ | Ó ń dá ZAP1, ZIP 302 TVLV, ọ̀rọ̀, alakomeji àti Ọ̀rọ̀ Ìfiránṣẹ́ òfo mọ̀ |
| Ohun èlò ìdánwò ìbámu | Àyẹ̀wò API 29 àti àyẹ̀wò ìlànà 14 |
| Fífi àmì ìtọ́kasí sílẹ̀ láti ọ̀dọ̀ ọ̀pọ̀ ènìyàn | Apẹrẹ ìfọwọ́sí ìwọ̀n ààlà FROST 2-of-3 fún títàn àwọn àmì ìtọ́kasí |

Ní Oṣù kẹta ọdún 2026, iṣẹ́ náà ṣe àkójọ àmì ìtọ́kasí mainnet 4 tó bo ewé 14. Àwọn nọ́mbà wọ̀nyí jẹ́ ti ọjọ́ yẹn. Ṣàyẹ̀wò ibi ìpamọ́ iṣẹ́ náà fún àwọn nọ́mbà tuntun.

## Àwọn ohun èlò

- [Kóòdù orísun](https://github.com/Frontier-Compute/zap1)
- [Àlàyé ìlànà](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Ìtọ́sọ́nà olùṣiṣẹ́](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK ìṣàyẹ̀wò (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Olùtúpalẹ̀ Ọ̀rọ̀ Ìfiránṣẹ́ (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [Àkọ́kọ́ àkànṣe ZIP, PR #1243](https://github.com/zcash/zips/pull/1243)
