<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Shielded_Coinholder_Voting.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# Ìdìbò Àpò Owó Tí a dáàbò bò

> Ní Oṣù Kẹjọ 2026, Zcash ṣe ìdìbò àwọn oní Àpò Owó, níbi tí àwọn ìdìbò ti dúró ní ìpamọ́, tí wọ́n sì ṣí àpapọ̀ àbájáde ìkẹyìn nìkan payá, nípa lílo ìlànà ìdìbò Tí a dáàbò bò tí Valar Group ṣe.

Ohun tí o máa kọ́: Bí ìdìbò ṣe lè ní ìwọ̀n gẹ́gẹ́ bí iye ZEC tí o ní, tí ó sì lè dúró ní ìpamọ́, tí a sì tún lè ka á lọ́nà tó péye, láìsí ẹni tó mọ bí o ṣe dìbò tàbí iye ohun-ìní rẹ.

Ìdìbò àwọn oní Àpò Owó Tí a dáàbò bò ń jẹ́ kí àwọn olówó Zcash dìbò lórí àwọn ìbéèrè nípa àyíká-ìṣe náà nípa lílo ZEC wọn tí a dáàbò bò. Kò sí ẹni tó mọ ohun tí ẹnìkọ̀ọ̀kan dìbò tàbí iye ZEC tí wọ́n ní, síbẹ̀ ẹnikẹ́ni lè ṣàyẹ̀wò pé àpapọ̀ àbájáde náà tọ́. Ó ń ṣiṣẹ́ lórí chain ìdìbò pàtó kan tí Valar Group ṣe, tí ó yàtọ̀ sí mainnet Zcash, nítorí náà owó gidi rẹ kì í rìn rárá. Fún àlàyé nípa bí Zcash ṣe ń ṣe àwọn ìpinnu ní gbogbogbòò, wo àkótán [Zcash Ìnáwó àti Ìṣàkóso](/zcash-community/zcash-governance). Ojú-ewé yìí dá lórí ìlànà ìdìbò cryptographic nìkan.

Ṣé o ṣẹ̀ṣẹ̀ mọ̀ nípa Zcash? Bẹ̀rẹ̀ pẹ̀lú [Kí ni ZEC àti Zcash](/start-here/what-is-zec-and-zcash), [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools), àti [zk-SNARKs](/zcash-tech/zk-snarks), lẹ́yìn náà padà síbí.

![Shielded voting flow: a voter proves their Ironwood balance at a snapshot, casts an encrypted ballot split into shares, which are homomorphically tallied and then threshold-decrypted into totals only](/content-images/shielded-voting-flow.webp)

## Ní ṣókí

<FaqGlance items='[{"label":"Kí ni","text":"Ìdìbò àṣírí tí ìwọ̀n rẹ dá lórí ìní àwọn olówó ZEC tí a dáàbò bò"},{"label":"Ìwọ̀n","text":"Ironwood ZEC kan ní Búlọ́ọ̀kù àwòrán ìpìlẹ̀ kan dọ́gba pẹ̀lú ìdìbò kan"},{"label":"Ẹni tó ṣe é","text":"Valar Group, lórí chain ìdìbò ọ̀tọ̀"},{"label":"Ìdìbò NU7","text":"Ìdìbò lórí ààlà NU7, tí a tẹ àbájáde jáde ní Oṣù Kẹsàn-án 2026"}]' />

## Àbájáde ìdìbò NU7

Ìdìbò NU7 parí ní Oṣù Kẹsàn-án 14, 2026. Gẹ́gẹ́ bí [CoinDesk](https://www.coindesk.com/tech/2026/09/16/zcash-holders-overwhelmingly-back-faster-transactions-and-bitcoin-style-halvings) ṣe sọ, nǹkan bí 2.4 mílíọ̀nù ZEC ló kópa, èyí tó fẹ́rẹ̀ẹ́ tó ìdá méjì nínú mẹ́ta ti 3.6 mílíọ̀nù ZEC tó lẹ́tọ̀ọ́ sí ìdìbò ní àkókò àwòrán ìpìlẹ̀. Èyí ga púpọ̀ ju ààlà ìkópa tó kéré jù, tó jẹ́ 1,000,000 ZEC.

| Ìbéèrè | Àbájáde |
|---|---|
| Àkókò Búlọ́ọ̀kù | 99.9% fọwọ́ sí dídín in kù láti ìṣẹ́jú-àáyá 75 sí 25 |
| Halving | 98.9% dìbò láti pa halving bí ti bitcoin mọ́ dípò lílo ìtẹ̀jáde owó tó túbọ̀ rọrùn |
| Ṣíṣàtúnpín Owó Nẹ́tíwọ́ọ̀kì (Ètò Ìdúróṣinṣin Nẹ́tíwọ́ọ̀kì) | 96.6% dìbò láti sún ṣíṣàtúnpín Owó Nẹ́tíwọ́ọ̀kì tí a kó jọ sí Oṣù Kejì 2031 |
| Àkókò NU7 | Nǹkan bí 99.3% dìbò láti ṣe NU7 ní kíákíá bí ó ti ṣeé ṣe, kí a sì yọ gbogbo ohun èlò tí kò bá ti ṣetán ní àkókò òpin Oṣù Kẹsàn-án 30 kúrò |
| Sprout | Àwọn olùdìbò ṣe àtìlẹ́yìn fún dídá àwọn Ìṣípò Owó Sprout dúró (a kò ròyìn ìdá ogorun kan) |

[Decrypt](https://decrypt.co/378460/zcash-closes-on-1400-after-coinholders-vote-to-keep-bitcoin-style-halvings) ròyìn àwọn àbájáde kan náà, ó sì ṣàkíyèsí pé àwọn ìgbìmọ̀ ìmọ̀ràn ti fẹ́ kí ṣíṣàtúnpín Owó Nẹ́tíwọ́ọ̀kì bẹ̀rẹ̀ ṣáájú. NU7 bẹ̀rẹ̀ iṣẹ́ ní Oṣù kọkànlá 6, 2026, pẹ̀lú àfojúsùn Búlọ́ọ̀kù ìṣẹ́jú-àáyá 25 àti pípín Owó Nẹ́tíwọ́ọ̀kì Ìṣípò Owó tó ń kó owó pamọ́ sínú àkójọpọ̀ ìpamọ́ tí yóò bẹ̀rẹ̀ ní nǹkan bí Oṣù Kejì 2031 ([CoinDesk](https://www.coindesk.com/tech/2026/11/06/zcash-s-landmark-nu7-upgrade-goes-live-speeding-up-private-payments)). Wo [NU7](/start-here/network-upgrades) fún ìmúdójúìwọ̀n náà fúnra rẹ̀.

## Ìdí tí ìdìbò àṣírí fi ṣòro

Ìdìbò àwọn oní Àpò Owó tó dára fẹ́ àwọn nǹkan mẹ́rin lẹ́ẹ̀kan náà, àwọn ọ̀nà tó rọrùn jù lọ láti ṣe é sì máa ń tako ara wọn.

1. Fi ìwọ̀n ìdìbò mọ́ iye ohun-ìní, kí ẹni tó bá ní ZEC púpọ̀ lè ní ìwọ̀n tó pọ̀ sí i.
2. Àṣírí ohun tí a yàn, kí ẹnikẹ́ni má mọ bí o ṣe dìbò.
3. Àṣírí iye ohun-ìní, kí ẹnikẹ́ni má mọ iye ZEC tí o ní.
4. Àpapọ̀ ìdìbò tó péye, tí ẹnikẹ́ni sì lè ṣàyẹ̀wò.

Láti fi ìwọ̀n ìdìbò mọ́ iye ohun-ìní, ó dà bíi pé o nílò láti mọ iye ohun-ìní gbogbo ènìyàn. Láti ka àwọn ìdìbò, ó dà bíi pé o nílò láti ṣí wọn. Ṣíṣe èyíkéyìí nínú àwọn nǹkan wọ̀nyí ní ọ̀nà àìfọ̀rọ̀wérọ̀ ń tú ìsọfúnni àṣírí náà payá gan-an tí [púùlù Tí a dáàbò bò](/using-zcash/shielded-pools) wà láti dáàbò bò, àwọn ìdìbò owó àtijọ́ sì tú ìsọfúnni nípa iye ohun-ìní payá nítorí èyí. Ìdìbò Tí a dáàbò bò yanjú ìjàmbá yìí pẹ̀lú àwọn irinṣẹ́ kan náà tó ń ṣiṣẹ́ fún ìsanwó Tí a dáàbò bò: [zero-knowledge proofs](/zcash-tech/zk-snarks), nullifiers, àti Ìṣàmìpamọ́.

## Èrò ìpìlẹ̀: àpótí ìdìbò tó ń ka ara rẹ̀

> turnstile jẹ́ kí o ka ohun tó gba inú ibi ìpamọ́ owó kọjá láìwo inú rẹ̀. Àpótí ìdìbò Tí a dáàbò bò tún lọ jìnnà sí i: ó ń kó àwọn ìdìbò tí a fi èdìdì dì jọ láìsí ṣíṣí wọn rí.

Fojú inú wo àpótí ìdìbò kan tó ní agbára àrà ọ̀tọ̀ mẹ́ta. Ó lè fi àpò ìwé tí a fi èdìdì dì kún àpapọ̀ tó ń pọ̀ sí i láìsí ṣíṣí i. Lẹ́yìn náà, ẹgbẹ́ àwọn òṣìṣẹ́, tí kò sí ẹnìkan ṣoṣo tó ní kọ́kọ́rọ́ náà, máa ṣí àpapọ̀ àbájáde ìkẹyìn nìkan payá. Kí o tó lè ju àpò ìwé sínú rẹ̀, o máa ń fi ìkọ̀kọ̀ ṣàfihàn pé o ní ZEC ní àkókò kan tó ti kọjá tí a ti pinnu, àti pé o kò tíì dìbò rí, láìfi hàn àwọn owó wo ló jẹ́ tìrẹ. Gbogbo ohun tó wà ní ìsàlẹ̀ ṣàlàyé bí wọ́n ṣe kọ àpótí yẹn gan-an.

## Yíyẹ àti àwòrán ìpìlẹ̀

Ìpele ìdìbò máa ń pinnu gíga àwòrán-ìgbà kan, Búlọ́ọ̀kù mainnet kan ṣoṣo ti Zcash, ìwọ̀n ìdìbò rẹ sì jẹ́ ìwọ̀ntúnwọ̀nsì owó tí o lè ná, tí a dáàbò bò, nínú Púùlù [Ironwood](/zcash-tech/ironwood) ní Búlọ́ọ̀kù yẹn. Òfin náà rọrùn: Ironwood ZEC kan ní àkókò àwòrán-ìgbà kan dọ́gba pẹ̀lú ìdìbò kan. Fún ìdìbò ààlà NU7, àwòrán-ìgbà náà jẹ́ Búlọ́ọ̀kù mainnet 3,459,350, ní nǹkan bí 19:00 UTC ní August 24, 2026, ìdìbò sì ṣí títí di 19:00 UTC ní September 14, 2026. Owó tí a lè ná, tí a dáàbò bò, nìkan ni a kà, nítorí náà ZEC Gbangba kò kópa.

1. Owó rẹ kì í rìn, bẹ́ẹ̀ ni a kì í ti í pa mọ́. A pinnu ẹni tó lẹ́tọ̀ọ́ sí ìdìbò ní àkókò àwòrán ìpìlẹ̀, nítorí náà o lè ná tàbí gbé ZEC lẹ́sẹ̀kẹsẹ̀ lẹ́yìn náà láìní ipa lórí ìdìbò rẹ.
2. Kò sí ìgbésẹ̀ ìforúkọsílẹ̀. Gíga àwòrán ìpìlẹ̀ nìkan ni a nílò, èyí tó mú kí ìlànà náà rọrùn, tó sì yẹra fún ṣíṣí ẹni tó fẹ́ dìbò payá.

## Ṣíṣe àfihàn iye owó rẹ láìṣí i payá

Nígbà tí o bá dìbò, Àpò Owó rẹ máa ṣe zero-knowledge proof tó fi hàn pé ní àkókò àwòrán ìpìlẹ̀, o ló nǹkan bí ZEC Tí a dáàbò bò tí a kò tíì ná. Ó jẹ́rìí fún ẹ̀rọ ìṣírò àṣírí pé iye owó náà bófin mu àti pé ó tóbi tó, ṣùgbọ́n kò ṣí àwọn Ẹyọ-owó payá, bẹ́ẹ̀ ni kò ṣe Ìṣípò Owó kankan lórí mainnet Zcash.

proof yẹn ṣẹ̀dá owó ìdìbò lórí chain ìdìbò tó dọ́gba pẹ̀lú iye owó rẹ ní àkókò àwòrán ìpìlẹ̀. Bọtìnì ìdìbò tuntun tí Àpò Owó rẹ ṣe fún ìpele yìí nìkan ló ní owó yẹn. Nítorí pé bọtìnì náà jẹ́ tuntun, tí kò sì so mọ́ àwọn àdírẹ́sì Zcash rẹ, kò sí ohun tó wà lórí chain ìdìbò tó lè tọpinpin rẹ̀ padà sí àwọn Ẹyọ-owó gidi rẹ. Nípasẹ̀ bí wọ́n ṣe ṣe é ni a kò fi lè so ìdánimọ̀ rẹ lórí chain mọ́ ìdìbò rẹ.

## Dídènà ìdìbò ju ẹ̀ẹ̀kan lọ ní ìkọ̀kọ̀

Láti dènà ẹnikẹ́ni kí ó má bàa dìbò lẹ́ẹ̀mejì pẹ̀lú àwọn owó kan náà, ètò náà gbọ́dọ̀ jẹ́rìí pé a kò ná àwọn Ẹyọ-owó tó wà lẹ́yìn iye owó rẹ ní àkókò àwòrán ìpìlẹ̀. Lórí mainnet, a máa ń ṣí nullifier Ẹyọ-owó kan payá, àmì àrà ọ̀tọ̀ tó fi hàn pé a ti ná án, àwọn Nódù Kíkún sì máa ń ṣàyẹ̀wò pé a kò tún lò ó. Ṣùgbọ́n ṣíṣí nullifier rẹ payá níbí yóò so ìdìbò rẹ mọ́ àwọn Ẹyọ-owó rẹ tààrà.

![Private double-vote prevention: instead of revealing a nullifier, the wallet uses Private Information Retrieval to fetch proof material while hiding which nullifier it asked about, then proves the note was unspent](/content-images/shielded-voting-pir.webp)

Nítorí náà, ìlànà náà ń fi òdìkejì rẹ̀ hàn ní ìkọ̀kọ̀. Ó ṣe àkójọ gbogbo nullifier tí a ti lò títí dé àkókò àwòrán ìpìlẹ̀, Àpò Owó rẹ sì fi hàn ní zero-knowledge pé nullifier Ẹyọ-owó rẹ kò sí nínú àkójọ náà. Èyí fi hàn pé a kò tíì ná Ẹyọ-owó náà láìṣí Ẹyọ-owó tó jẹ́ payá.

Ìṣòro kan ṣì wà. Gbigba apá àkójọ tí o nílò láti ọ̀dọ̀ server yóò ṣí nullifier rẹ payá fún server náà, àkójọ náà sì tóbi. [Ìgbàpadà Ìsọfúnni Àdáni](/zcash-tech/private-information-retrieval) (PIR) yanjú àwọn ìṣòro méjèèjì: Àpò Owó rẹ máa gba ìsọfúnni tó nílò gan-an, nígbà tí ó ń fi Ìṣàmìpamọ́ pamọ́ ohun tí ó béèrè fún. A máa ń ṣàyẹ̀wò àbájáde náà lòdì sí àkótán àkójọ nullifier tí a tẹ̀ jáde, nítorí náà server aláìṣòótọ́ kò lè ṣe àbájáde èké.

## Sísọ ìdìbò ìṣàmìpamọ́

Fún ìbéèrè kọ̀ọ̀kan, Àpò Owó rẹ máa ṣe nǹkan mẹ́ta.

1. Ó máa fi Ìṣàmìpamọ́ ṣàmì sí ìwọ̀n ìdìbò rẹ fún ìgbìmọ̀ ìṣírò nípa lílo Ìṣàmìpamọ́ homomorphic, irú Ìṣàmìpamọ́ kan tí ó jẹ́ kí a lè kó ciphertext jọ láìṣí wọn. Èyí ló ń jẹ́ kí àpótí náà kó àwọn ìdìbò jọ láìka wọn.
2. Ó máa pín ìdìbò rẹ sí àwọn share ọ̀tọ̀ọ̀tọ̀ 16, kí ó lè ṣòro fún ìgbìmọ̀ tí gbogbo ọmọ ẹgbẹ́ rẹ̀ bá ń fọwọ́sowọ́pọ̀ pàápàá láti tún iye ìdìbò ẹnìkan ṣoṣo kó jọ.
3. Ó máa fi àwọn share náà ránṣẹ́ ní àwọn àkókò tí a yàn ní àìròtẹ́lẹ̀ nípasẹ̀ ọ̀pọ̀ server, kí olùṣọ̀kan má lè mọ̀ pé àwọn share náà jẹ́ ti olùdìbò kan náà nípa àkókò tí wọ́n dé.

Share kọ̀ọ̀kan ní zero-knowledge proof tirẹ̀ tó fi hàn pé ó jẹ́ apá tó bófin mu ti ìdìbò tó péye, nítorí náà kò sí ẹni tó lè fi ìdìbò tí kò ní ìtìlẹ́yìn kún un. A máa ń fi homomorphic kó àwọn share tí a ti ṣàyẹ̀wò jọ sínú àpapọ̀ ìṣàmìpamọ́ tó ń pọ̀ sí i fún ìdáhùn tí o yàn.

## Ṣíṣírò láìṣí ìdìbò kankan

Aláṣẹ ìdìbò oníṣọ̀kan ló ń ṣe ìṣírò náà: ó kéré tán àwọn olùfọwọ́sí chain ìdìbò 10, tí kò sí ẹnìkan ṣoṣo nínú wọn tó lè ṣí Ìṣàmìpamọ́ ohunkóhun. Ní ìbẹ̀rẹ̀ ìpele kan, wọ́n máa ń ṣe ayẹyẹ ìṣẹ̀dá bọtìnì papọ̀, èyí tó máa ń ṣẹ̀dá bọtìnì Ìṣàmìpamọ́ kan, tí bọtìnì ìṣí tí ó bá a mu sì máa ń pín sí gbogbo wọn, tí a kò sì kó jọ sí ibì kan.

> Kò sí òṣìṣẹ́ kan ṣoṣo tó ní kọ́kọ́rọ́ náà. Àpótí náà kì í ṣí títí tí ìdá méjì nínú mẹ́ta wọn yóò fi yí àwọn kọ́kọ́rọ́ wọn papọ̀; bó tilẹ̀ jẹ́ pé wọ́n bá ṣe bẹ́ẹ̀, àpapọ̀ àbájáde nìkan ni yóò ṣí payá.

Nígbà tí ìpele náà bá parí, àpapọ̀ àbájáde ìṣàmìpamọ́ ti wà tẹ́lẹ̀ láti inú kíkó homomorphic tí a ṣe lókè. Olùfọwọ́sí kọ̀ọ̀kan máa tẹ ìṣí apá kan jáde pẹ̀lú proof tó fi hàn pé ó ṣí i lọ́nà tó péye. Nígbà tí ó bá kéré tán ìdá méjì nínú mẹ́ta bá ti kópa, a máa so àwọn apá wọn pọ̀ láti gba àpapọ̀ ìdìbò tó ṣeé kà fún ìbéèrè kọ̀ọ̀kan; kò sì sí ohun mìíràn tí a máa ṣí rí. Nódù Kíkún èyíkéyìí lè ṣàyẹ̀wò proof àpapọ̀ tó fi hàn pé ìṣírò náà tọ́, kí gbogbo ènìyàn lè jẹ́rìí sí i láìgbẹ́kẹ̀ lé àwọn olùfọwọ́sí.

## Ẹni tó ń ṣiṣẹ́ ètò náà àti ohun tí wọn kò lè ṣe

Apẹrẹ náà ya ipa méjì sọ́tọ̀ kí ẹgbẹ́ kankan má bàa ní agbára tó pọ̀ jù.

![Separation of powers: a coordinator multisig sets which questions appear but cannot see votes, while a validator set counts but cannot read individual ballots or forge a tally](/content-images/shielded-voting-roles.webp)

Ìgbìmọ̀ multisig olùṣọ̀kan jẹ́ ẹgbẹ́ 2-of-5 pẹ̀lú àwọn aṣojú láti Project Tachyon, [Zcash Foundation](/zcash-organizations/zcash-foundation), ZODL, [Shielded Labs](/zcash-organizations/shielded-labs), àti Valar Group. Ó pinnu àwọn ìbéèrè tó máa dé orí chain, ó sì jẹ́rìí sí bọtìnì Ìṣàmìpamọ́ fún ìpele kọ̀ọ̀kan, ṣùgbọ́n kò lè rí, yí padà, tàbí dí àwọn ìdìbò ẹnìkọ̀ọ̀kan lọ́wọ́. Ẹnikẹ́ni tí kò bá fẹ́ràn àwọn ìbéèrè náà lè ṣiṣẹ́ chain ìdìbò tirẹ̀, nítorí pé software náà ṣí sí gbogbo ènìyàn, ó sì jẹ́ Láìnílò àṣẹ.

Àwọn olùfọwọ́sí ni ó kéré tán àwọn nódù 10 tó ní bọtìnì ìṣí tí a pín, tí wọ́n sì ń ṣe ìṣí nípa ààlà. Wọn kò lè ṣí ìdìbò ẹnìkọ̀ọ̀kan tàbí dá àpapọ̀ àbájáde èké sílẹ̀, nítorí gbogbo ìṣí ní proof ìṣí tó péye tí gbogbo ènìyàn lè rí.

## Ète ààlà ìkópa

Àwọn olùṣètò máa ń ṣètò ààlà ìkópa: a kà àbájáde ìdìbò sí aṣojú àwọn oní Àpò Owó nìkan bí ó bá kéré tán 1,000,000 ZEC bá kópa nínú ó kéré tán ìbéèrè kan, títí kan àwọn tí kò dìbò. Ààlà ìkópa náà kì í pinnu ìbéèrè kankan, a kì í sì lò ó lọ́tọ̀ọ̀tọ̀ fún ìbéèrè kọ̀ọ̀kan. Ìṣàyẹ̀wò kan ṣoṣo ni fún gbogbo ìdìbò náà, nítorí náà a máa ń gba àbájáde kan ní pàtàkì nígbà tí iye ZEC tó pọ̀ bá kópa. Bí ó bá kéré sí ààlà yẹn, a kì í ka àbájáde náà sí àmì tó ní ìtumọ̀.

## Ohun tí ìlànà yìí kò dáàbò bò kúrò lọ́wọ́ rẹ̀

Lílóye ààlà ìlànà náà ṣe pàtàkì fún òye rẹ̀.

1. Ó jẹ́ àmì, kì í ṣe ìpinnu tó di dandan. Ìdìbò àwọn oní Àpò Owó ń wọn èrò tí ìwọ̀n rẹ dá lórí iye ohun-ìní, ó sì ń ṣèrànwọ́ fún ìlànà Zcash tó wọ́pọ̀ ti [ìṣàkóso](/zcash-community/zcash-governance) dípò kí ó rọ́pò rẹ̀.
2. Ìwọ̀n ìdìbò rẹ dá lórí iye owó, nítorí náà agbára ń tẹ̀ lé iye ohun-ìní. Dídín ìṣòro kù lè mú kí àwọn ènìyàn púpọ̀ sí i kópa, ṣùgbọ́n kò yí bí ZEC ṣe pọ̀ sí ọwọ́ àwọn díẹ̀ padà.
3. Ìgbìmọ̀ multisig olùṣọ̀kan ló ṣètò ètò àwọn ìbéèrè, ó sì yan àwọn tó máa fara hàn. Kò lè fọwọ́ kan àwọn ìdìbò, ẹnikẹ́ni sì lè ṣiṣẹ́ chain tó ń díje, ṣùgbọ́n ṣíṣètò àwọn ìbéèrè ṣì jẹ́ orísun agbára kan.
4. Ìṣírò nílò kí àwọn olùfọwọ́sí wà lórí ayélujára. Láti ṣe àpapọ̀ àbájáde, ó kéré tán ìdá méjì nínú mẹ́ta wọn gbọ́dọ̀ fọwọ́sowọ́pọ̀, nítorí náà ìjákulẹ̀ ńlá tàbí kí wọ́n kọ̀ láti kópa ní ìṣọ̀kan lè fa àbájáde náà sẹ́yìn.
5. Àṣírí iye ohun-ìní nígbà tí gbogbo ọmọ ẹgbẹ́ bá ń fọwọ́sowọ́pọ̀ jẹ́ ààbò tó ní ọ̀pọ̀ ìpele, kì í ṣe òfin tí a ti fi ẹ̀rí múlẹ̀. Bí gbogbo ìgbìmọ̀ náà bá tún kọ́kọ́rọ́ náà kó jọ ní ìkọ̀kọ̀, pípín àwọn share àti fífi wọn ránṣẹ́ ní àkókò tó yàtọ̀ ló ń dáàbò bo iye ohun-ìní rẹ; àwọn apẹ̀ẹrẹ náà sì jẹ́wọ́ pé ààbò wọ̀nyí rọ̀ díẹ̀ sí i nígbà tí wọ́n bá fọwọ́sowọ́pọ̀. Ṣíṣàyẹ̀wò ìrìnàjò ìsọfúnni ní ọ̀nà tó lọ́gbọ́n ṣì jẹ́ ewu tó kù.
6. Ó ní àwọn ẹ̀yà tó ń ṣiṣẹ́ pọ̀ sí i ju ti àpẹrẹ àtijọ́ lọ. Àwọn server PIR, àwọn server fífi ìdìbò ránṣẹ́, bọtìnì ìdìbò tuntun, àti àwọn proof onípele púpọ̀ lè ní àṣìṣe tàbí ètò tí kò tọ́. Kódù orísun ètò náà ṣí sí gbogbo ènìyàn, a sì ti jẹ́ kí àwọn òmìnira ṣàyẹ̀wò àwọn apá rẹ̀, èyí tó ń ṣàkóso ewu náà dípò píparẹ́ rẹ̀.

Ohun méjì tó ṣe pàtàkì jù tí ó dáàbò bò dáadáa, tí a sì lè ṣàyẹ̀wò ni pé: A kò lè so ìdìbò rẹ mọ́ ìdánimọ̀ rẹ, àpapọ̀ àbájáde ìkẹyìn nìkan ló sì máa ń ṣí payá.

## Àkójọ ọ̀rọ̀ pàtàkì

| Ọ̀rọ̀ | Ìtumọ̀ rẹ̀ ní èdè rọrùn |
|---|---|
| Chain ìdìbò | blockchain ọ̀tọ̀ tí Valar Group kọ́, tó ń ṣiṣẹ́ ìdìbò náà; àwọn Ẹyọ-owó Zcash rẹ kì í lọ sórí rẹ̀ |
| Gíga àwòrán ìpìlẹ̀ | Búlọ́ọ̀kù mainnet tí iye owó rẹ̀ ń pinnu ìwọ̀n ìdìbò (Búlọ́ọ̀kù 3,459,350 fún ìdìbò NU7) |
| Nullifier | Àmì àrà ọ̀tọ̀ tí ó fi hàn pé a ti ná Ẹyọ-owó kan; ṣíṣí i payá yóò so ìdìbò mọ́ Ẹyọ-owó náà, nítorí náà ìdìbò máa ń fi ẹ̀rí hàn pé kò sí nínú àkójọ náà dípò bẹ́ẹ̀ |
| Ìgbàpadà Ìsọfúnni Àdáni (PIR) | Gbigba ìsọfúnni láti ọ̀dọ̀ server nígbà tí o ń fi ìsọfúnni tí o béèrè pamọ́ |
| Ìṣàmìpamọ́ homomorphic | Ìṣàmìpamọ́ tí ó jẹ́ kí a lè kó àwọn ciphertext jọ láìṣí wọn |
| Ìgbìmọ̀ multisig olùṣọ̀kan | Ẹgbẹ́ 2-of-5 tó ń fọwọ́ sí àwọn ìbéèrè àti bọtìnì ìpele náà, ṣùgbọ́n tí kò lè rí tàbí yí àwọn ìdìbò padà |
| Aláṣẹ ìdìbò | Àwọn olùfọwọ́sí 10 tàbí jù bẹ́ẹ̀ lọ tó ní bọtìnì ìṣí tí a pín papọ̀, tí wọ́n sì ń ṣí àpapọ̀ àbájáde ìkẹyìn nìkan payá |
| Ìṣí nípa ààlà | Mú àbájáde padà wá nìkan nígbà tí iye tó tó ti àwọn tó ní apá bọtìnì, ìyẹn ìdá méjì nínú mẹ́ta níbí, bá fọwọ́sowọ́pọ̀ |
| Ààlà ìkópa | Iye ìkópa tó kéré jù, tó jẹ́ 1,000,000 ZEC, kí a tó ka ìdìbò náà sí aṣojú |

## Àwọn ìbéèrè tí a sábà máa ń béèrè

<FaqItem q="Ṣé àwọn owó mi yóò rìn tàbí kí wọ́n tì í pa mọ́ nígbà tí mo bá dìbò?">

Rárá. A máa ń díwọ̀n ẹ̀tọ́ ìdìbò ní Búlọ́ọ̀kù àwòrán ìpìlẹ̀, nítorí náà ZEC rẹ kì í rìn, o sì ṣì lè ná a. Ìdìbò máa ń ṣe proofs lórí chain ọ̀tọ̀, kì í ṣe Ìṣípò Owó Zcash kan.

</FaqItem>

<FaqItem q="Ṣé ẹnikẹ́ni lè mọ bí mo ṣe dìbò tàbí iye ohun-ìní tí mo ní?">

Rárá. A máa ń fi Ìṣàmìpamọ́ bo àwọn ìdìbò, àpapọ̀ àbájáde nìkan ni a sì máa ń ṣí. A kò lè so ìdìbò rẹ mọ́ ìdánimọ̀ rẹ, a sì pín iye ohun-ìní rẹ sí share 16 tí a fi ránṣẹ́ ní àkókò tó yàtọ̀ láti dáàbò bò ó kódà lọ́wọ́ ìgbìmọ̀ tó ń fọwọ́sowọ́pọ̀.

</FaqItem>

<FaqItem q="Kí ló ń dí ẹnikan lọ́wọ́ láti dìbò lẹ́ẹ̀mejì tàbí láti dìbò pẹ̀lú owó tí kò ní?">

Ìdìbò kọ̀ọ̀kan ní àwọn zero-knowledge proofs tó fi hàn pé ìdìbò náà ní ìtìlẹ́yìn láti ọ̀dọ̀ iye owó àwòrán ìpìlẹ̀ gidi tí a kò tíì ná, proof àìsí-nínú-àkójọ tó dá lórí PIR sì fi hàn pé a kò tíì ná Ẹyọ-owó tó wà lẹ́yìn rẹ̀, láìṣí Ẹyọ-owó náà payá.

</FaqItem>

<FaqItem q="Ta ló ń ka àwọn ìdìbò?">

Àwọn olùfọwọ́sí tí a pín káàkiri, tó jẹ́ ó kéré tán 10, tí kò sí ẹnìkan ṣoṣo nínú wọn tó lè ṣí Ìṣàmìpamọ́ ohunkóhun. Ìdá méjì nínú mẹ́ta wọn gbọ́dọ̀ fọwọ́sowọ́pọ̀ kí àpapọ̀ àbájáde lè ṣí payá, gbogbo ìṣí sì ní proof ìṣí tó péye tí gbogbo ènìyàn lè rí.

</FaqItem>

<FaqItem q="Ṣé àbájáde náà di dandan?">

Ó jẹ́ àmì èrò àwọn oní Àpò Owó, tí ìwọ̀n rẹ dá lórí iye ohun-ìní. Ó ń sọ fún ìṣàkóso Zcash tó wọ́pọ̀ dípò kí ó mú ìyípadà kan ṣẹ láìfọwọ́sí.

</FaqItem>

<FaqItem q="Ṣé mo lè ṣiṣẹ́ tàbí ṣàyẹ̀wò èyí fúnra mi?">

Bẹ́ẹ̀ ni. Valar Group ti tẹ software chain ìdìbò náà, àwọn circuits, ètò PIR, àti olùṣàyẹ̀wò àpapọ̀ àbájáde jáde fún ẹnikẹ́ni láti ṣàyẹ̀wò àti ṣiṣẹ́.

</FaqItem>

## Ṣàyẹ̀wò òye rẹ

**Bí gbogbo ìdìbò bá ní Ìṣàmìpamọ́, tí gbogbo olùdìbò sì jẹ́ àìlórúkọ, báwo ni ẹnikẹ́ni ṣe lè mọ̀ dájú pé àpapọ̀ àbájáde tí a tẹ̀ jáde tọ́, àti pé ẹnikẹ́ni kò dìbò lẹ́ẹ̀mejì?**

Proof mẹ́ta ló ń ṣe iṣẹ́ náà. Ìdìbò kọ̀ọ̀kan ní zero-knowledge proof tó fi hàn pé ìdìbò náà ní ìtìlẹ́yìn láti ọ̀dọ̀ iye owó àwòrán ìpìlẹ̀ gidi, nítorí náà a kì í ka ìdìbò tí kò ní ìtìlẹ́yìn. Proof àìsí-nínú-àkójọ tó dá lórí PIR fi hàn pé a kò tíì ná Ẹyọ-owó tó wà lẹ́yìn ìdìbò náà, èyí tó dènà ìdìbò lẹ́ẹ̀mejì láìṣí Ẹyọ-owó náà payá. Nígbà tí àwọn olùfọwọ́sí bá ṣí àpapọ̀ àbájáde, olúkúlùkù máa tẹ proof ìṣí tó péye jáde, nítorí náà Nódù Kíkún èyíkéyìí lè jẹ́rìí pé a ṣí àwọn nọ́ńbà ìkẹyìn lọ́nà òótọ́ láti inú àwọn ìdìbò tí a fi Ìṣàmìpamọ́ bo.

## Àwọn ohun èlò ìtọ́kasí

- [NU7 Ìkéde Ìdìbò Àwọn Oní Àpò Owó (Valar Group àti Project Tachyon)](https://forum.zcashcommunity.com/t/nu7-coinholder-vote/56912) - àkọsílẹ̀ àpérò tó ṣàlàyé ààlà ìdìbò náà, gíga àwòrán ìpìlẹ̀, àti ìtòlẹ́sẹẹsẹ àkókò
- [Chain Ìdìbò Àwọn Oní Àpò Owó: Apẹrẹ ìmọ̀ ẹ̀rọ](https://forum.zcashcommunity.com/t/the-coinholder-voting-chain/56925) - àlàyé ìlànà tí ojú-ewé yìí dá lé lórí
- [Valar Group Àkọsílẹ̀ ìdìbò Tí a dáàbò bò](https://valargroup.gitbook.io/shielded-vote-docs) - ìtọ́kasí tí a ń tọ́jú fún chain ìdìbò náà
- [Valar Group Kódù ìdìbò àti àwọn àyẹ̀wò (GitHub)](https://github.com/valargroup/vote-sdk) - ìmúṣẹ orísun-ṣí àti àwọn àyẹ̀wò rẹ̀

## Àwọn ojú-ewé tó jọ mọ́ ọn

- [Ìgbàpadà Ìsọfúnni Àdáni](/zcash-tech/private-information-retrieval) - ọ̀nà proof àìsí-nínú-àkójọ tó ń dènà ìdìbò lẹ́ẹ̀mejì ní ìkọ̀kọ̀
- [Ironwood](/zcash-tech/ironwood) - Púùlù Tí a dáàbò bò tí iye owó rẹ̀ ń pinnu ìwọ̀n ìdìbò
- [zk-SNARKs](/zcash-tech/zk-snarks) - ètò proof tó wà lẹ́yìn àwọn proof iye owó àti yíyẹ
- [Àwọn Púùlù Tí a dáàbò bò](/using-zcash/shielded-pools) - ohun tí iye owó Tí a dáàbò bò túmọ̀ sí àti ìdí tí ó fi dúró ní ìpamọ́
- [Zcash Àkótán Ìnáwó àti Ìṣàkóso](/zcash-community/zcash-governance) - bí àmì èrò yìí ṣe ń kópa nínú ètò ìpinnu gbogbogbòò ti Zcash
- [Shielded Labs](/zcash-organizations/shielded-labs) - ọ̀kan lára àwọn ọmọ ẹgbẹ́ márùn-ún ti ìgbìmọ̀ multisig olùṣọ̀kan
