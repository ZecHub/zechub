# Itifaki ya Uthibitishaji ya ZAP1

ZAP1 huwezesha programu kuthibitisha kuwa jambo fulani limetokea, kama vile uzinduzi, malipo (payment) au uhamisho, bila kuchapisha maelezo yake. Matukio huwekewa heshi na kupangwa katika mti wa Merkle, na mzizi wa mti pekee ndio huandikwa kwenye Zcash, ndani ya ujumbe wa faragha (shielded memo). Mtu yeyote aliye na thibitisho (proof) anaweza kulikagua dhidi ya mnyororo (chain). Data ya tukio hubaki kuwa ya faragha.

> **Hali:** ZAP1 ni mradi wa chanzo huria wa mtu mwingine, si kiwango kinachokubalika cha Zcash. Rasimu yake ya ZIP, [PR #1243](https://github.com/zcash/zips/pull/1243), ilikuwa bado wazi kwa ajili ya mapitio mnamo Novemba 2026.

## Jinsi inavyofanya kazi

1. **Sajili aina za matukio.** Mwendeshaji hufafanua matukio anayojali (uzinduzi, malipo, uhamisho) na kuyatuma kwenye mfano wake wa ZAP1.
2. **Weka heshi kwa kila tukio.** Kila tukio huwa jani, huwekewa heshi kwa kutumia BLAKE2b-256 iliyotenganishwa kwa kikoa, na majani huongezwa kwenye mti wa Merkle.
3. **Weka mzizi kama nanga.** Kizingiti kinapofikiwa, mzizi husimbwa kama ujumbe wa `ZAP1:09` na kutumwa katika muamala (transaction) wa faragha wa Orchard.
4. **Thibitisha.** Mtu yeyote aliye na heshi ya jani anaweza kufuata njia kutoka kwenye jani hadi kwenye mzizi, kisha hadi kwenye nanga ya on-chain, bila kumwamini mwendeshaji.

```
Your app  -->  ZAP1 API  -->  Merkle tree  -->  Zcash anchor
                  |                                    |
             event types                         shielded memo
          (DEPLOYMENT, etc)                    (ZAP1:09:{root})
```

Kila mwendeshaji hutumia mfano wake mwenyewe, wenye funguo, mti na nanga zake. Hakuna kinachoshirikiwa kati ya waendeshaji.

## Sifa kuu

- **Haitegemei programu mahususi:** Mwendeshaji yeyote wa Zcash anaweza kufafanua aina zake za matukio na mifuatano ya ubinafsishaji.
- **Hulinda faragha:** Mizigo ya matukio huwekewa heshi kwanza, kwa hiyo heshi pekee ndizo hufika kwenye mnyororo.
- **Inaweza kuthibitishwa kwa kujitegemea:** Kukagua thibitisho kunahitaji kifurushi cha thibitisho na ufikiaji wa mnyororo pekee; hakuna kinachohitajika kutoka kwa mwendeshaji.
- **Inaelekea kwenye ZIP 302:** Ujumbe wa `ZAP1:09` wa sasa ni umbizo la mpito. Lengo lililotajwa ni kusajili uthibitishaji kama aina ya mzigo wa [ZIP 302](https://zips.z.cash/zip-0302) pindi ZIP hiyo itakapokamilika.

## Kilichopo

| Sehemu | Maelezo |
|---|---|
| Utekelezaji wa marejeo | Rust, wenye leseni ya MIT |
| SDK ya uthibitishaji | Crate ya Rust kwenye crates.io, yenye toleo la WASM |
| SDK ya JavaScript | Imechapishwa kwenye npm |
| Kisimbuaji ujumbe | Hutambua ZAP1, ZIP 302 TVLV, ujumbe wa maandishi, wa jozi na tupu |
| Kifurushi cha ulinganifu | Ukaguzi 29 wa API na ukaguzi 14 wa itifaki |
| Uwekaji wa nanga wa wahusika wengi | Muundo wa kusaini kwa kizingiti cha 2-kati-ya-3 wa FROST kwa ajili ya kutangaza nanga |

Kufikia Machi 2026, mradi uliripoti nanga 4 za mainnet zinazohusu majani 14. Takwimu hizi ni za tarehe hiyo. Angalia hazina ya mradi ili kupata nambari za sasa.

## Nyenzo

- [Msimbo chanzo](https://github.com/Frontier-Compute/zap1)
- [Vipimo vya itifaki](https://github.com/Frontier-Compute/zap1/blob/main/ONCHAIN_PROTOCOL.md)
- [Mwongozo wa mwendeshaji](https://github.com/Frontier-Compute/zap1/blob/main/OPERATOR_GUIDE.md)
- [SDK ya uthibitishaji (`zap1-verify`)](https://crates.io/crates/zap1-verify)
- [Kisimbuaji ujumbe (`zcash-memo-decode`)](https://crates.io/crates/zcash-memo-decode)
- [Rasimu ya ZIP, PR #1243](https://github.com/zcash/zips/pull/1243)
