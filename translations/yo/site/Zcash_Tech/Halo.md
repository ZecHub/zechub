<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Halo.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Ṣàtúnṣe Ojúewé"/>
</a>

# Halo

## Ní ṣókí

Halo jẹ́ ètò ẹ̀rí zero-knowledge (ZKP) àtúnṣe tí kò nílò ìgbẹ́kẹ̀lé, tí Sean Bowe ṣàwárí ní Electric Coin Co. Ó mú àìní trusted setup kúrò, ó sì mú kí àkópọ̀ proof àtúnṣe ṣeé lò ní iṣe, èyí sì ni ìpìlẹ̀ fún ètò ìmúgbòòrò àti ààbò lọ́wọ́lọ́wọ́ ti Zcash.

- **Ohun tí ó jẹ́:** ìkọ́lé zk-SNARK tó ní àtúnṣe tó gbéṣẹ́, tí kò sì nílò ayẹyẹ trusted setup.
- **Ìdí tí ó fi ṣe pàtàkì:** Púùlù Tí a dáàbò bò ti Zcash Orchard, tí a mú ṣiṣẹ́ pẹ̀lú NU5 ní 2022, ń ṣiṣẹ́ lórí Halo 2 — ìmúṣẹ ìwádìí yìí fún lílò gidi.
- **Ànímọ́ pàtàkì:** kò sí “ìdọ̀tí olóró” láti inú ayẹyẹ ìṣètò, àwọn proof sì lè jẹ́rìí sí iye proof mìíràn tí kò ní ààlà tó ṣeé lò.
- **Ìwé-àṣẹ:** Halo 2 jẹ́ orísun ṣíṣí lábẹ́ [MIT àti Apache 2.0](https://github.com/zcash/halo2#readme), nítorí náà ẹnikẹ́ni nínú àgbègbè yìí lè kọ́ lé e lórí.

---

## Àlàyé Pàtàkì

Halo jẹ́ ètò ẹ̀rí zero-knowledge àtúnṣe tí kò nílò ìgbẹ́kẹ̀lé, tí Sean Bowe ṣàwárí ní Electric Coin Co. Ó mú trusted setup kúrò, ó sì mú kí blockchain Zcash lè gbé ẹrù pọ̀ sí i. Halo ni ètò ẹ̀rí zero-knowledge àkọ́kọ́ tó gbéṣẹ́ tí ó sì tún ṣe àtúnṣe — ọ̀pọ̀ ènìyàn sì kà á sí ìlọsíwájú sáyẹ́ǹsì tó tóbi.

![halo](/content-images/_unavailable.svg "halo")

### Àwọn apá méjì náà

- **Ètò Ìfọwọ́sí Polynomial Kúkúrú.** Ó jẹ́ kí ẹni tó ń ṣe commitment lè ṣe commitment sí polynomial kan pẹ̀lú ọ̀rọ̀ kúkúrú tí verifier lè lò láti jẹ́rìí sí àwọn ìṣírò tí a sọ pé a rí nínú polynomial tí a ṣe commitment sí.
- **Ẹ̀rí Oracle Ìbánisọ̀rọ̀ Polynomial.** Verifier béèrè lọ́wọ́ prover (algoridimu kan) láti ṣí gbogbo commitment ní àwọn ojúami tó yàn, nípa lílo ètò ìfọwọ́sí polynomial, ó sì ṣàyẹ̀wò pé ìdọ́gba náà tọ́ láàárín wọn.

### Kò sí trusted setup

Àwọn ìkọ́lé zk-SNARK kan, bí Groth16, nílò trusted setup láti ṣẹ̀dá àwọn pàrámítà gbogbogbòò wọn, èyí tí a sábà máa ń pè ní common reference string (CRS). A pín CRS náà pẹ̀lú àwọn prover àti verifier; kì í ṣe àṣírí tí a gbọ́dọ̀ pa run. A gbọ́dọ̀ sọ ohun àárín àṣírí (“ìdọ̀tí olóró”) tí trusted setup irú èyí mú jáde nù. Ìṣírò aláàárín ọ̀pọ̀ ẹgbẹ́ tó ní ààbò lè pín ìgbẹ́kẹ̀lé náà: ayẹyẹ náà ní ààbò bí ó bá kéré tán olùkópa kan bá tẹ̀lé ìlànà náà tí ó sì pa àfikún àṣírí rẹ̀ run. Wo ECC [àlàyé nípa àwọn pàrámítà gbogbogbòò àti ìdọ̀tí olóró](https://zodl.com/snark-parameters/).

Àwọn Púùlù Tí a dáàbò bò àtijọ́ ti Zcash Sprout àti Sapling lo àwọn ètò proof tó nílò trusted setup, BCTV14 àti Groth16 ní ọ̀kọ̀ọ̀kan. Àwọn pàrámítà gbogbogbòò wọn ṣì wà fún ṣíṣe proof àti ìmúdájú. Àníyàn náà ni bóyá a pa ohun èlò setup àṣírí mọ́, èyí tó lè jẹ́ kí a ṣe proof èké; fífi CRS fúnra rẹ̀ jáde jẹ́ ohun tí a retí, kò sì tú ohun èlò àṣírí náà síta.

Halo so àkópọ̀ proof àtúnṣe pọ̀ mọ́ ètò ìfọwọ́sí polynomial tó dá lórí àríyànjiyàn ọjà inú. Àwọn pàrámítà gbogbogbòò rẹ̀ kò nílò ayẹyẹ trusted setup tàbí pípa trapdoor setup àṣírí run. Ìwé [Halo 2 ṣàlàyé àwọn pàrámítà ẹgbẹ́ gbogbogbòò wọ̀nyí](https://zcash.github.io/halo2/background/pc-ipa.html#setup). Èyí yàtọ̀ sí mímú kí structured reference string tí ayẹyẹ kan ṣe ṣeé ṣe láti ṣe àtúnṣe sí.

Yíyọ ohun tí setup yìí nílò kúrò ń mú àìní gbígbẹ́kẹ̀lé nínú pípa ohun èlò àṣírí ti ayẹyẹ run kúrò fún àwọn proof Halo. Kò fi hàn pé ayẹyẹ Sprout tàbí Sapling àtijọ́ kò ní ìbàjẹ́, bẹ́ẹ̀ ni kò jẹ́rìí pé gbogbo àtúnṣe protocol tó tẹ̀ lé yóò ní ààbò. Àwọn proof àtúnṣe jẹ́rìí sí àwọn ìṣirò tí a fi sínú àwọn circuit wọn, lábẹ́ àwọn àròsọ ètò proof náà. Àwọn circuit àti ìmúṣẹ tó tọ́ ṣì ṣe pàtàkì; ECC [Halo 2àlàyé ìmúṣẹ](https://zodl.com/technical-explainer-halo-on-zcash/) ṣàkíyèsí ní pàtó ewu àwọn àṣìṣe tuntun tàbí àbùkù ìṣètò.

[Sean Boweàlàyé rẹ̀ ní Dystopia Labs](https://www.youtube.com/watch?v=KdkVTEHUxgo)

---

## Àwòrán / Àfiwé

### Ẹ̀wọ̀n akọ̀wé ìjẹ́rìí

Rò ó pé zk-SNARK déédéé dà bí ìwé tí akọ̀wé ìjẹ́rìí fọwọ́ sí: àmì kan, ìmúdájú kan, ó tán. Ṣùgbọ́n wá rò pé o ní láti fi hàn pé òkìtì ìwé ẹgbẹ̀rún mẹ́wàá jẹ́ ojúlówó. Bí kò bá sí àtúnṣe, verifier yóò ní láti ṣàyẹ̀wò gbogbo àmì.

Halo sọ ìwé kọ̀ọ̀kan tí a ti fìdí rẹ̀ múlẹ̀ di àmì lórí ìwé *tó tẹ̀ lé e*, títí gbogbo òkìtì náà yóò fi di ìwé kan ṣoṣo pẹ̀lú àmì kan ṣoṣo. Ṣíṣàyẹ̀wò ìwé ìkẹyìn tó láti gbẹ́kẹ̀lé gbogbo ẹ̀wọ̀n náà — ohun pàtàkì sì ni pé akọ̀wé ìjẹ́rìí ti Halo (ètò proof) ń ṣe àwọn àmì fúnra rẹ̀ láì nílò aláṣẹ òde láti ṣètò èdìdì rẹ̀.

### Ìdí tí yíyọ trusted setup kúrò fi ṣe pàtàkì

Nínú àwọn ètò trusted setup àtijọ́, “èdìdì” gbogbogbòò (CRS) máa ń wá láti inú ayẹyẹ kan. Àwọn olùkópa gbọ́dọ̀ pa ohun àárín àṣírí wọn run, kí wọ́n sì pa àwọn pàrámítà gbogbogbòò mọ́. Halo yẹra fún ayẹyẹ yẹn àti trapdoor setup àṣírí rẹ̀. Èyí kò mú àìní ààbò fún àwọn spending key àwọn olùlò kúrò, bẹ́ẹ̀ ni kò mú àìní ṣíṣàyẹ̀wò àwọn àròsọ àti ìmúṣẹ ètò proof náà kúrò.

---

## Ìwádìí Jinlẹ̀

### Àwọn proof àtúnṣe

Àkópọ̀ proof àtúnṣe ń jẹ́ kí proof kan ṣoṣo lè jẹ́rìí pé iye proof mìíràn tí kò ní ààlà tó ṣeé lò tọ́, èyí sì ń díwọ̀n iye ìṣirò ńlá (àti ìsọfúnni). Èyí jẹ́ apá pàtàkì fún ìmúgbòòrò, nítorí ó ń jẹ́ kí nẹ́tíwọ́ọ̀kì náà lè gbòòrò ní ọ̀nà petele nígbà tí àwọn ẹgbẹ́ kéékèèké ti àwọn olùkópa ṣì lè gbẹ́kẹ̀lé pé ìyókù nẹ́tíwọ́ọ̀kì náà ní ìdúróṣinṣin.

Ṣáájú Halo, ṣíṣe àkópọ̀ proof àtúnṣe nílò ìṣirò tó gbowó gan-an àti trusted setup. Ọ̀kan lára àwọn àwárí pàtàkì ni ọgbọ́n kan tí a pè ní **ìpínná iye ìṣirò tí a tún lò**: àkópọ̀ àtúnṣe nípa lílo ètò ìfọwọ́sí polynomial tó dá lórí àríyànjiyàn ọjà inú, èyí tó mú iṣẹ́ rẹ̀ sunwọ̀n sí i lọ́pọ̀lọpọ̀ tí ó sì yẹra fún trusted setup.

Ìwé [Halo](https://eprint.iacr.org/2019/1021.pdf) ṣàlàyé ètò ìfọwọ́sí polynomial yìí ní kíkún, ó sì ṣàwárí pé ọ̀nà tuntun kan wà láti kó àwọn proof jọ nínú rẹ̀. Ọ̀nà náà jẹ́ kí a lè fìdí iye proof ńlá tí a ṣẹ̀dá lọ́tọ̀ọ̀tọ̀ múlẹ̀, ó sì fẹ́rẹ̀ẹ́ yára bíi ṣíṣàyẹ̀wò proof kan ṣoṣo. Èyí nìkan ti fúnni ní àfidípò tó dára ju zk-SNARKs àtijọ́ tí a lò nínú Zcash.

### Halo 2

Halo 2 jẹ́ ìmúṣẹ zk-SNARK tó ní iṣẹ́ gíga, tí a kọ ní Rust, tó mú àìní trusted setup kúrò, tó sì tún ṣètò ìpìlẹ̀ fún ìmúgbòòrò nínú Zcash.

<a href="">
    <img src="/content-images/Halo-puzzle-03-1024x517-e034023d10.webp" alt="" width="500" height="300"/>
</a>

Ó ní àkópọ̀ gbígbòòrò ti ọ̀nà náà, tí a ń pè ní **ètò àkójọ**. Ìlànà ìṣètò yìí fi hàn bí ìpínná iye ìṣirò tí a tún lò ṣe ń ṣiṣẹ́ ní tòótọ́: nípa fífi proof kún ohun kan tí a ń pè ní **akójọ**, níbi tí proof kọ̀ọ̀kan ti ń ronú lórí ipò akójọ tó ti wà tẹ́lẹ̀, a lè ṣàyẹ̀wò gbogbo proof àtijọ́ (nípa ìfìdímúlẹ̀ lẹ́sẹẹsẹ) nípa ṣíṣàyẹ̀wò ipò akójọ lọ́wọ́lọ́wọ́ nìkan.

<a href="">
    <img src="/content-images/l4HrYgE-1ea7bc32f7.webp" alt="" width="500" height="300"/>
</a>

Lẹ́sẹ̀ kan náà, ọ̀pọ̀ ẹgbẹ́ mìíràn ń ṣàwárí Polynomial IOP tó gbéṣẹ́ ju Sonic lọ (èyí tí a lò nínú Halo 1), bíi Marlin. Ètò tó gbéṣẹ́ jù lọ nínú àwọn protocol wọ̀nyí ni PLONK, tó fúnni ní òmìnira ńlá láti ṣe àwọn ìmúṣẹ tó gbéṣẹ́ ní ìbámu pẹ̀lú àìní ìṣàkóso kọ̀ọ̀kan, tó sì ń fúnni ní àkókò prover tó dára sí i ní ìlọ́po 5 ju Sonic lọ.

[Àkótán PLONK](https://www.youtube.com/watch?v=P1JeN30RdwQ)

### Halo nínú àgbègbè tó gbòòrò

Electric Coin Company bá Protocol Labs, Filecoin Foundation, àti Ethereum Foundation ṣe àdéhùn láti ṣèwádìí nípa Halo R&D, títí kan bí a ṣe lè lo ìmọ̀ ẹ̀rọ náà nínú àwọn nẹ́tíwọ́ọ̀kì wọn. Àdéhùn náà fẹ́ láti mú ìmúgbòòrò, ìbáṣiṣẹ́pọ̀ àti Àṣírí sunwọ̀n sí i káàkiri àwọn àgbègbè, àti fún Web 3.0.

Ní àfikún, Halo 2 wà lábẹ́ àwọn ìwé-àṣẹ orísun ṣíṣí [MIT àti Apache 2.0](https://github.com/zcash/halo2#readme), èyí túmọ̀ sí pé ẹnikẹ́ni nínú àgbègbè náà lè fi ètò proof náà kọ́ nǹkan.

**Filecoin.** Láti ìgbà tí a ti mú un ṣiṣẹ́, àwọn iṣẹ́ akanṣe bí zkEVM ti gba ilé-ìkàwé halo2 wọlé, ó sì ṣeé ṣe kí Halo 2 wọ inú ètò proof fún Ẹ̀rọ Ìṣiṣẹ́ Filecoin. Filecoin nílò ọ̀pọ̀ proof tó gbowó nípa ààyè-àkókò àti proof ẹ̀dà; Halo 2 ṣe pàtàkì fún dídín lílo ààyè kù àti mímú kí nẹ́tíwọ́ọ̀kì náà lè gbòòrò sí i. Fídíò [Filecoin Foundation pẹ̀lú Zooko](https://www.youtube.com/watch?v=t4XOdagc9xw). Àwọn àgbègbè méjèèjì yóò tún jàǹfààní bí a bá lè sanwó ibi ìpamọ́ Filecoin ní ZEC, kí rírà ibi ìpamọ́ lè ní Àṣírí kan náà bí àwọn ìfiránṣẹ́ owó Tí a dáàbò bò ti Zcash — pẹ̀lú fífi àwọn fáìlì sínú ibi ìpamọ́ Filecoin pamọ́ àti ṣíṣe àtìlẹ́yìn fún àwọn oníbàárà fóònù alágbèéká tó so fáìlì àwòrán mọ́ Ọ̀rọ̀ Ìfiránṣẹ́ tí a ti ṣe ìṣàmìpamọ́ ti Zcash. Àpilẹ̀kọ bulọọgi [ECC × Filecoin](https://electriccoin.co/blog/ethereum-zcash-filecoin-collab/)

**Ethereum.** A ń ṣe proof Halo 2 fún Verifiable Delay Function (VDF) tó gbéṣẹ́. VDF jẹ́ ohun ìpìlẹ̀ cryptography tó ní ọ̀pọ̀ àpẹẹrẹ lílò, títí kan ṣíṣe randomness fún smart contract àti yíyan adarí nínú Proof of Stake. ECC, Filecoin Foundation, Protocol Labs, àti Ethereum Foundation tún ń ṣiṣẹ́ pẹ̀lú [SupraNational](https://www.supranational.net/), olùpèsè tó mọ̀ nípa cryptography tí ohun èlò kọ̀ǹpútà ń mú yára, fún ìdàgbàsókè GPU àti ASIC tó ṣeé ṣe fún VDF. Ẹgbẹ́ [Ìwádìí Àṣírí àti Ìmúgbòòrò](https://appliedzkp.org/) ń ṣèwádìí àwọn ọ̀nà míì tí proof Halo 2 lè gbà mú Àṣírí àti ìmúgbòòrò Ethereum sunwọ̀n sí i.

### Àwọn iṣẹ́ akanṣe mìíràn tó ń lo Halo

- [Anoma](https://anoma.net/blog/hash-functions-in-plonkup) — protocol swap multichain aládàáṣe tó ń dáàbò bo Àṣírí
- [Orbis](https://docs.orbisprotocol.com/orbis/technology/halo-2) — zkRollup L2 lórí Cardano
- [DarkFi](https://dark.fi/book/arch/arch.html) — blockchain zkEVM L1 aládàáni
- [Scroll](https://scroll.mirror.xyz/nDAbJbSIJdQIWqp9kn8J0MVS4s6pYBwHmK7keidQs-k) — zkRollup L2 lórí Ethereum

---

## Ìtumọ̀ fún Lílò Gidi

**Fún Zcash fúnra rẹ̀**

- Púùlù Tí a dáàbò bò Orchard, tí a mú ṣiṣẹ́ pẹ̀lú NU5, ni ìmúṣẹ ètò proof tuntun yìí lórí nẹ́tíwọ́ọ̀kì Zcash. Apẹrẹ turnstile kan náà tí a lò láàárín Sprout àti Sapling ló ń ṣọ́ ọ, pẹ̀lú èrò láti yọ àwọn Púùlù Tí a dáàbò bò àtijọ́ kúrò díẹ̀díẹ̀.
- Lẹ́yìn NU5 (àárín ọdún 2022), ó ṣeé ṣe láti so proof àtúnṣe pọ̀ mọ́ ètò náà, àwọn àfikún Àṣírí mélòó kan sì wá pẹ̀lú rẹ̀ — pàtàkì jù lọ ni ìmúlẹ̀ “Actions” dípò àwọn ohun èlò àbáwọlé/àbájáde, èyí tó dín iye metadata Ìṣípò Owó kù.
- Yíyọ trusted setup kúrò ń mú ewu ètò tó lè tún ṣẹlẹ̀ ní gbogbo ìgbéga protocol pàtàkì kúrò.

**Fún àwọn tó ní owó àti àwọn tó ń ṣiṣẹ́ nẹ́tíwọ́ọ̀kì**

- Àkópọ̀ proof àtúnṣe lè díwọ̀n iye ìṣirò tí kò ní ààlà, ṣẹ̀dá àwọn ètò pínpín tó ṣeé ṣàyẹ̀wò, àti mú agbára Layer 1 sunwọ̀n sí i fún àwọn olùṣiṣẹ́ Nódù Kíkún — èyí ṣe pàtàkì fún àwọn àfikún bíi Shielded Assets Zcash àti àwọn ètò ìgbà pípẹ́ ti Zcash.

---

## Àṣìṣe Tó Wọ́pọ̀

| Ìgbàgbọ́ tí ó wọ́pọ̀ | Ohun tó jẹ́ òtítọ́ |
| --- | --- |
| “Halo jẹ́ ìgbéga ọjọ́ iwájú tí Zcash ń dúró de.” | Orchard, tó ti ń ṣiṣẹ́ lórí mainnet láti NU5 (2022), ti ń ṣiṣẹ́ lórí Halo 2. |
| “Bí kò bá sí trusted setup, kò sí pàrámítà kankan.” | Halo ṣì ń lo àwọn pàrámítà gbogbogbòò. Wọn kò nílò ayẹyẹ tí àwọn olùkópa ti gbọ́dọ̀ ṣeé gbẹ́kẹ̀ lé pé wọn yóò pa ohun èlò setup àṣírí run. |
| “Halo 2 àti ìwé Halo jẹ́ ohun kan náà.” | Ìwé [](https://eprint.iacr.org/2019/1021.pdf) ṣàlàyé ètò ìfọwọ́sí polynomial àti ìpínná iye ìṣirò tí a tún lò; Halo 2 ni ìmúṣẹ Rust fún lílò gidi, tó ní ètò àkójọ àti ìṣètò ìṣirò PLONKish. |
| “Àtúnṣe ń ran ìmúgbòòrò ìmúdájú Búlọ́ọ̀kù lọ́wọ́ nìkan.” | Àtúnṣe tún ń díwọ̀n ìṣirò ní ìpele àpùlikéṣọ̀nù — wo proof ààyè-àkókò/ẹ̀dà ti Filecoin àti iṣẹ́ VDF fún Ethereum. |

---

## Àwọn Ojúewé Tó Jọmọ́

- [zk-SNARKs](/zcash-tech/zk-snarks) — ẹ̀ka ìmọ̀ ẹ̀rọ gbogbogbòò tí Halo jẹ́ ara rẹ̀
- [Halo (ìwé ìwádìí)](https://eprint.iacr.org/2019/1021.pdf) — ìtẹ̀jáde àtilẹ̀wá
- [Ironwood](/zcash-tech/ironwood) àti [The Turnstile](/zcash-tech/the-turnstile) — bí àwọn Púùlù Tí a dáàbò bò ṣe ń ṣí lọ sí omíràn nígbà tí a ń yọ àwọn àtijọ́ kúrò
- [Zcash Shielded Assets](/zcash-tech/zcash-shielded-assets) — àfikún kan tó jàǹfààní láti inú proof àtúnṣe
- [Zebra Full Node](/zcash-tech/zebra-full-node) — ìmúṣẹ nódù tó ń fìdí proof lórí chain múlẹ̀

## Ẹ̀kọ́ Síwájú

- [Ìfihàn sí ZKP àti Halo 2 — Hanh Huynh Huu](https://www.youtube.com/watch?v=jDHWJLjQ9oA)
- [Halo 2 pẹ̀lú Daira àti Str4d — ZK Podcast](https://www.youtube.com/watch?v=-lZH8T5i-K4)
- [Àlàyé ìmọ̀ ẹ̀rọ lórí blog](https://electriccoin.co/blog/technical-explainer-halo-on-zcash/)
- [Halo 2 Ìfihàn Àwùjọ — Ying Tong @ Zcon3](https://www.youtube.com/watch?v=JJi2TT2Ahp0)

**Ìwé Àkọsílẹ̀**

- [Halo 2 àwọn ohun èlò](https://github.com/mhchia/awesome-halo2)
- [Halo 2 àwọn ìwé ìtọ́sọ́nà](https://zcash.github.io/halo2/)
- [Halo 2 GitHub](https://github.com/zcash/halo2)
