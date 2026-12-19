<a href="https://github.com/ZecHub/zechub/edit/main/site/Privacy_Tools/Nym_Zcash_Anonymity.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>


# Nym Kutokujulikana kwa kutumia mtandao mchanganyiko (mixnet) kwa Zcash

Zcash Mabwawa ya faragha [shielded pools] huficha kiasi, watumaji na wapokeaji kwenye mnyororo. Hayafichi njia ya mtandao kati ya pochi [wallet] na seva ya lightwallet. Mtandao mchanganyiko wa Nym huongeza ulinzi huo unaokosekana katika safu ya mtandao. Kulingana na tangazo la Nym, muunganisho huu unatumika katika pochi za uzalishaji (Zingo, Zkool).

> **Chanzo:** [Jinsi Nym inavyoongeza kutokujulikana kwenye pochi za Zcash](https://nym.com/blog/zcash-mixnet-anonymity) (Nym, 13 Oktoba 2026).

## Kinacholindwa

Nym Hugawanya pakiti za miamala (kwa kawaida KB 7–15 za data za matumizi na mathibitisho ya ZK) kuwa pakiti za Sphinx na kuzipitisha kwenye mtandao mchanganyiko. Hii:

- Huficha anwani ya IP ya mtumaji dhidi ya seva ya lightwallet
- Huchanganya trafiki na trafiki nyingine ya Nym
- Hutoa takribani biti 17 za entropia [entropy] katika mipangilio ya chaguo-msingi, huku seti ya watumiaji wasioweza kutambulika ikitajwa kuwa na zaidi ya watumiaji 100,000

Malipo na maombi ya bei katika Zingo v7 hupitia njia hii kwa chaguo-msingi.

## Kile kisicholindwa

Usawazishaji wa mnyororo, maulizo ya nullifier, upakuaji wa miamala na trafiki ya mempool kwa sasa hutumia muunganisho wa kawaida wa indexer. Metadata ya kiwango cha kifaa au programu iliyo nje ya pakiti zilizochanganywa pia haijajumuishwa katika wigo wa Nym.

Ikiwa mfumo wako wa vitisho unahitaji trafiki ya usawazishaji ifichwe, tumia pochi yenye mtandao mchanganyiko wa ndani pamoja na NymVPN ya kiwango cha mfumo. Tazama [Nym VPN](/guides/nym-vpn).

## Pochi

| Pochi | Hali | Maelezo |
| --- | --- | --- |
| Zingo v7 | Inatumika, chaguo-msingi | `makers run-cli` hujumuisha `nym-proxy`. Kipindi huanza bila muunganisho; `--online`, `--remember-online`, au `--server` hutoa idhini. |
| Zkool | Inatumika | Muunganisho wa ndani wa mtandao mchanganyiko. |
| Nyingine | Kupitia NymVPN | Elekeza pochi kupitia hali ya Mixnet ya kiwango cha mfumo. |

Maelezo ya usanidi wa njia ya kiwango cha pochi yako katika [Elekeza trafiki ya pochi ya Zcash kupitia mtandao mchanganyiko wa Nym](/guides/nym-mixnet-wallet-setup).

## Mabadilishano ya kasi

| Njia | Ucheleweshaji wa kulinganisha | Kuchanganya | Dokezo |
| --- | --- | --- | --- |
| Clearnet | 1× | Hakuna | Kiwango cha msingi |
| Tor | ~3.7× | Hakuna (mitiririko ya FIFO) | Mpinzani wa kimataifa bado anaweza kulinganisha trafiki |
| Mtandao mchanganyiko wa Nym | ~12.5× (~sekunde 3.4 kwa kila utangazaji) | Ndiyo | Polepole zaidi, lakini una ulinzi imara zaidi |

Kukuza idadi ya watumiaji wa Nym wanaoshiriki huongeza kutokujulikana kwa ufanisi zaidi kuliko kuongeza ucheleweshaji zaidi.

## Usafi wa tabaka la programu: nym-swizzle-zcash

Ulinzi wa safu ya mtandao hautoshi. Hata kwa mtandao mchanganyiko au VPN kamili, seva ya lightwallet bado inaweza kuunganisha vipindi kwa kuchunguza mifumo ya safu ya programu:

- Kuunganisha sehemu za kuanzia za kurejesha usawazishaji: Wateja huendelea na usawazishaji kuanzia `previous end + 1` hasa, kwa hiyo seva inaweza kuunganisha vipindi kwa kutumia urefu wa block pekee.
- Kusawazisha kisha kutuma: Pochi husawazisha mara moja kabla ya kutangaza muamala, jambo linalowezesha seva kuhusisha muamala na kipindi cha awali cha usawazishaji.

Kifurushi cha [`nym-swizzle-zcash`](https://nym.com/docs/developers/swizzle/zcash) hutekeleza sera ya usafi mahususi kwa Zcash inayoshughulikia masuala yote mawili. Hufungasha vipengele vya jumla vya `nym-swizzle` katika sera inayozingatia mnyororo kwa light clients.

### Vipindi vya usawazishaji vilivyowekwa kwenye vipimo maalumu

Maombi hupanuliwa ili yalingane na gridi ya mtandao mzima yenye vipindi vya siku moja. Mwanzo huzungushwa kwenda chini na mwisho kwenda juu. Vipindi vinaweza kubainishwa, hupangwa kwa kupanda, na haviingiliani. Ukaguzi wa mabadiliko ya mnyororo hubaki ndani ya kipindi kilichopanuliwa ili sehemu halisi ya kuanzia ya kuendelea isifichuliwe. Kutokujulikana hutokana na migongano (pochi nyingi kutoa mipaka ileile), wala si kelele.

### Utangazaji usiofungamana na usawazishaji

Utumaji wa miamala hucheleweshwa kwa kutumia usambazaji wa kieleksiponenti (wastani wa blocks 144 ≈ saa 3, kiwango cha juu cha blocks 576 ≈ saa 12) unaolingana na upangaji wa uhamishaji wa ZIP 318. Ucheleweshaji huzidi muda wa kawaida wa uhai wa michakato, kwa hiyo ratiba huhifadhiwa. Muamala huundwa tu wakati wa kutekelezwa, kwa kutegemea taarifa mpya zaidi ya mnyororo. Usawazishaji na utangazaji vinapaswa kutumia seva tofauti.

Kifurushi hiki hutoa sifa za `BlockSource` na `TxBroadcaster`, hukusanywa kwa `wasm32-unknown-unknown`, na hakina mfumo wake wa mtandao. Tazama nyaraka za [Nym](https://nym.com/docs/developers/swizzle/zcash) kwa API kamili na mifano.

## Vyanzo

- [Jinsi Nym inavyoongeza kutokujulikana kwenye pochi za Zcash](https://nym.com/blog/zcash-mixnet-anonymity) — Nym, 13 Oktoba 2026
- [nym-swizzle-zcash: Sera ya Usafi kwa Light Clients za Zcash](https://nym.com/docs/developers/swizzle/zcash) — Nyaraka za Nym
- [Zingo + Nym](https://zingolabs.org/zingo/blog/zingo-nym/) — Zingo Labs
- [Elekeza trafiki ya pochi ya Zcash kupitia mtandao mchanganyiko wa Nym](/guides/nym-mixnet-wallet-setup) — ZecHub
- [Nym VPN](/guides/nym-vpn) — ZecHub
