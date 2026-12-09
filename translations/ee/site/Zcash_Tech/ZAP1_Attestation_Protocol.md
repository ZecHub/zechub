# ZAP1 Protocol Ɖaseɖefia

ZAP1 naa dɔwɔƒe la ŋuŋlɔɖe be nu aɖe dzɔ, abe dɔwɔwɔ ƒe ɖoɖo, fexexe [payment] alo tsɔtsɔe yi teƒe bubu ene, eye wòŋlɔ nuŋɔŋlɔwo ƒe detanyawo ɖe anyi o. Wotsɔ nu dzɔdzɔawo ƒe hashwo wɔ Merkle tree, eye tree la ƒe akaɖedzi koe woyɔ ɖe Zcash dzi, le nya kpui [memo] ɣaɣla [shielded] me. Ame sia ame si le ɖaseɖigbalɛ [proof] la si ate ŋu akpɔe le ɖoɖonu [chain] la nu. Nu dzɔdzɔawo ƒe nyatakaka le ɣaɣla [privacy] me.

> **Status:** ZAP1 nye dɔwɔƒe si woyɔa ɖe mɔ̃nu le, eye ame bubuwoe wɔe, menye Zcash ŋuti ɖoɖo si wotsɔe se o. Eƒe ZIP ŋɔŋlɔɖe, [PR #1243](https://github.com/zcash/zips/pull/1243), le afi ma hã, wolee kpɔm le November 2026.

## Ale si wòwɔna

1. **Ŋlɔ nuŋlɔɖi ƒomeviwo.** Dɔwɔla la tia nuŋlɔɖi siwo le eƒe susu me (deployments, fexexe [payment]wo, transferwo), eye wòɖo wo ɖe eya ŋutɔ ƒe ZAP1 instance me.
2. **Wòha nuŋlɔɖi ɖesiaɖe ƒe hash.** Nuŋlɔɖi ɖesiaɖe zu leaf, wohae kple domain-separated BLAKE2b-256, eye wotsɔ leafwo kɔ ɖe Merkle tree me.
3. **Wòɖo xexlẽdzesi la ƒe gbɔ.** Ne threshold va se ɖo la, woɖo xexlẽdzesi la ɖe `ZAP1:09` nya kpui [memo] me, eye woɖo-e le ɣaɣla [shielded] Orchard gaɖoɖo [transaction] me.
4. **Wòkpɔe nyuie.** Ame sia ame si le leaf hash la ŋu ate ŋu akplɔ mɔ tso leaf la gbɔ yi xexlẽdzesi la gbɔ, eye wòava ɖo ɖoɖonu dzi [on-chain] xexlẽdzesi la ŋu, evɔ meɖoa dzi se operator la o.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Dɔwɔla ɖesiaɖe wɔa eya ŋutɔ ƒe instance, kple eya ŋutɔ ƒe kpeawo, tree kple akaɖedziwo. Nu aɖeke mele dɔwɔlaawo dome ɖiɖim o.

## Nɔnɔme veviwo

- **Wome tsɔa dɔwɔƒe ɖeka pɛ o:** Zcash dɔwɔla sia dɔwɔla ate ŋu aɖo eya ŋutɔ ƒe nu dzɔdzɔ ƒomeviwo kple personalisation strings.
- **Ɖea ɣaɣla ta:** Wɔa hash na nu dzɔdzɔwo ƒe nyatakaka vevie la gbã, ale be hashwo ko wòtoa ɖoɖonu la dzi.
- **Ate ŋu akpɔ ɖase le eya ŋutɔ ƒe ŋusẽnu dzi:** Be wòakpɔ ɖase aɖe la, proof bundle la kple ɖoɖonu la gbɔkpɔ ko wòhiã, menye nu aɖeke tso dɔwɔla la gbɔ o.
- **Eyi ta be wòakpɔ ZIP 302:** `ZAP1:09` nya kpui si wòle fifia nye ɖoɖo si wòtsɔna le ɣeyiɣi si le tsatre me. Ta si wòɖo ɖe anyi lae nye be woaŋlɔ attestation la abe [ZIP 302](https://zips.z.cash/zip-0302) payload ƒomevi ene ne ZIP la va ɖo nu.

## Nu siwo li

| Ɖoɖo ƒe akpa | Detanyawo |
|---|---|
| Nɔnɔmetata ƒe dɔwɔwɔ | Rust, wòɖo MIT ƒe lɔlɔ̃nu |
| Ɖasekpɔ SDK | Rust crate le crates.io dzi, kple WASM build |
| JavaScript SDK | Wotsɔe ɖe npm dzi |
| Nya kpui ƒe decoder | Ena be wòanya ZAP1, ZIP 302 TVLV, nuŋɔŋlɔ, binary kple nya kpui si me nu mele o |
| Conformance kit | API kpɔɖeŋu 29 kple protocol kpɔɖeŋu 14 |
| Ame geɖe ƒe akaɖedzi ɖoɖo | FROST 2-of-3 threshold signing ɖoɖo si woatsɔ akaɖedziwo aɖo ɖe broadcast dzi |

Le March 2026 me la, dɔwɔƒe la ɖe mainnet akaɖedzi 4 siwo kpɔ agba 14 ta. Nɔnɔme siawo tso ɣeyiɣi ma me. Kpɔ dɔwɔƒe la ƒe repository be nànya xexlẽdzesi siwo li fifia.

## Nɔnɔmetatawo

- [Dɔwɔwɔ ƒe kɔd](https://github.com/Frontier-Compute/zap1)
- [Protocol ƒe ŋɔŋlɔɖe](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Dɔwɔla ƒe mɔfiame](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [Ɖasekpɔ SDK (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Nya kpui decoder (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [ZIP ŋɔŋlɔɖe, PR #1243](https://github.com/zcash/zips/pull/1243)
