<a href="https://github.com/zechub/zechub/edit/main/site/Using_Zcash/Wallet_Birthday_Height.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Urefu wa Block wa Kuzaliwa kwa Pochi

> Block ambayo pochi yako huanza kutafuta inapojenga upya salio lako. Iandike kando ya maneno yako ya kurejesha pochi.

Utajifunza: urefu wa block wa kuzaliwa ni nini, kwa nini pochi za faragha zinauhitaji, nini hutokea unapokuwa umechelewa au mapema sana, na jinsi ya kuupata, kuukadiria au kuusahihisha katika ZODL, Zkool, zingo-cli na Zallet.

Urefu wa block wa kuzaliwa kwa pochi ni nambari ya block: sehemu kwenye mnyororo ambapo pochi hutafuta miamala yake yenyewe. [ZIP 326](https://zips.z.cash/zip-0326) huufafanua kama mpaka wa chini, unaojulikana kwa pochi, wa block ya kwanza ambayo akaunti ingeweza kupokea fedha. Unapounda pochi, programu hurekodi urefu wa kuzaliwa kwa ajili yako. Unaporejesha pochi kutoka kwa maneno ya kurejesha pochi au ufunguo wa kutazama, kwa kawaida unapaswa kuuweka tena, kwa sababu maneno hayo hayana taarifa hiyo.

Kwa nini hili ni muhimu. Ikiwa urefu wa kuzaliwa umechelewa sana, pochi iliyorejeshwa huonyesha salio lililo dogo mno, au sifuri, ingawa fedha ziko salama on-chain. Ikiwa ni wa mapema mno, urejeshaji ambao ungeweza kuchukua dakika unaweza kuchukua saa. Kuandika nambari hiyo unapohifadhi nakala ya maneno yako huchukua sekunde chache na huepusha matatizo yote mawili.

## Kwa kifupi

- Urefu wa block wa kuzaliwa ni block ambayo pochi yako huanza kuchanganua. Unapaswa kuwa sawa na au chini ya block ya muamala wa kwanza wa pochi.
- Umechelewa mno: Malipo yaliyopokelewa kabla yake hayapatikani na salio huonekana si sahihi. Fedha bado zipo; rejesha pochi au changanua tena ukitumia urefu wa mapema zaidi.
- Umeanza mapema mno: Hakuna kinachokosekana, lakini usawazishaji wa kwanza huchukua muda mrefu zaidi.
- Maneno yako ya kurejesha pochi hayajumuishi urefu huo. ZODL huonyesha kwenye skrini ya maneno ya kurejesha pochi, Zkool huyaita “Urefu wa Kuzaliwa”, zingo-cli hutumia `--birthday`, na Zallet huhitaji `birthday_height` ili kurejesha akaunti.
- Usipoujua, chagua urefu unaojua kwa hakika kuwa ni wa mapema zaidi: makadirio ya mwezi ya ZODL, kifaa cha [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) kwenye wiki, au urefu wa uboreshaji wa mtandao uliotokea kabla hujaanza kutumia pochi.

## Mfano wa kuona akilini

Fikiria ukiomba chumba cha barua kitafute kila barua iliyowahi kutumwa kwako. Bahasha hazina majina nje, kwa hiyo mhudumu lazima ajaribu ufunguo wako kwenye kila bahasha iliyo kwenye kumbukumbu. Ukisema “anza kuanzia siku niliyohamia”, utafutaji ni wa haraka na kamili. Ukisema “anza kuanzia mwezi uliopita”, barua za zamani hazitakaguliwa kamwe. Ukisema “anza kuanzia siku jengo lilipofunguliwa”, hakuna kinachokosekana, lakini utafutaji huchukua muda mrefu zaidi.

## Kwa nini pochi za faragha zinahitaji sehemu ya kuanzia

Malipo ya faragha husimbwa kwa mpokeaji, na hakuna chochote kwenye mnyororo kinachoonyesha matokeo gani ni ya nani. Pochi hupata fedha zake kwa usimbuaji wa majaribio: hujaribu kusimbua kila tokeo la faragha kwa kutumia funguo zake za kutazama na kuhifadhi yanayofanikiwa ([ZIP 307](https://zips.z.cash/zip-0307)). Pochi nyepesi pia lazima ipakue data hiyo kutoka kwa seva ya light wallet kwa kila block inayochanganua, kwa hiyo uchanganuzi hutumia kipimo data na muda.

Urefu wa kuzaliwa huiambia pochi mahali salama pa kuanzia. Nyaraka za Zkool zinaeleza kuwa huruka blocks zilizo kabla ya urefu wa kuzaliwa kwa sababu kunaweza kuwa na mamilioni ya miamala ya kukagua kabla ya hapo. Pochi pia huhifadhi hali ya mti wa commitment za madokezo kufikia block iliyo kabla tu ya urefu wa kuzaliwa, ili iweze kujenga njia za Merkle zinazohitajika kutumia madokezo inayopata baadaye. Katika maktaba za pochi za Zcash, hali hiyo ya mti ni sehemu ya rekodi ya urefu wa kuzaliwa ([`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html)).

Maneno ya kurejesha pochi hayawezi kuwa na urefu wa kuzaliwa. Maneno ya [BIP 39](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki) husimba tu entropia nasibu na jumla hakiki, kwa hiyo urefu wa kuzaliwa lazima uhifadhiwe kando. ZODL hueleza kuwa nakala yake ya akiba ni maneno 24 pamoja na urefu wa block wa hiari, yaani urefu wa kuzaliwa kwa pochi ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).

## Kuchelewa mno au kuanza mapema mno

| Urefu wa kuzaliwa unaoweka | Kinachotokea | Cha kufanya |
|---|---|---|
| Sawa na au kabla kidogo ya muamala wa kwanza | Kila kitu hupatikana na usawazishaji huwa mfupi kadiri iwezekanavyo | Hakuna |
| Mapema zaidi sana kuliko muamala wa kwanza | Kila kitu hupatikana, lakini usawazishaji wa kwanza huchukua muda mrefu na hutumia data zaidi | Hakuna, au subiri ukamilike |
| Baada ya muamala wa kwanza | Fedha zilizopokelewa kabla ya urefu wa kuzaliwa hazipatikani, kwa hiyo salio na historia si sahihi | Rejesha pochi au changanua tena ukitumia urefu wa mapema zaidi (tazama hapa chini) |

ZIP 326 inabainisha kuwa kwa kawaida imekuwa salama kwa pochi kutumia urefu wa kuzaliwa wa mapema zaidi kwa tahadhari. Mwongozo wa Zkool unasema vivyo hivyo kwa mtumiaji: thamani si lazima iwe sahihi kabisa, lakini lazima iwe chini ya urefu halisi wa kuzaliwa.

Fedha zilizofichwa na urefu wa kuzaliwa uliochelewa hazijapotea. Bado ziko on-chain na bado zinadhibitiwa na funguo zako; pochi haikuchanganua blocks hizo tu.

Pochi pia hutumia urefu wa kuzaliwa kuamua mabwawa gani yachanganue. Rasimu ya ZIP 326 inaelekeza pochi zisichanganue bwawa la Orchard kabisa kwa akaunti ambayo urefu wake wa kuzaliwa ni baada ya uboreshaji wa Ironwood (NU6.3, block 3,428,143), kwa sababu akaunti iliyoundwa baada ya uboreshaji huo haina njia ya kupokea fedha katika bwawa la Orchard.

## Kupata urefu wa block wa kuzaliwa

- **ZODL.** Urefu wa kuzaliwa huonyeshwa kwenye skrini ya kuhifadhi nakala ya maneno ya kurejesha pochi ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)). Unaweza kufungua skrini hiyo wakati wowote kupitia menyu ya “...”: Zaidi > Mipangilio ya Hali ya Juu > Zodl Maneno ya Kurejesha Pochi ([ZODL support](https://support.zodl.com/article/12-backing-up-zodl)).
- **Zkool.** Kila akaunti ina urefu wa kuzaliwa, ambao unaweza kuuona na kuubadilisha kwenye ukurasa wa kuhariri akaunti ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** Amri ya `birthday` huuchapisha, na `recovery_info` huchapisha maneno ya mbegu pamoja na urefu wa kuzaliwa na idadi ya akaunti ([zingo-cli commands](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/src/commands.rs)).
- **Zallet.** Mwongozo wa kuhifadhi nakala unaomba urekodi, kwa kila akaunti, alama ya utambulisho wa mbegu, faharasa ya akaunti ya ZIP 32, jina la akaunti na urefu wa kuzaliwa ([Zallet book](https://zcash.github.io/zallet/guide/backup.html)).
- **Pochi nyingine.** Angalia skrini za kuhifadhi nakala au mipangilio, ukitafuta “birthday”, “birth height” au urefu wa block. Ikiwa pochi yako haionyeshi chochote kati ya hivyo, andika tarehe uliyoifungua.
- **Kifaa cha wiki.** Kifaa cha [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) hukadiria urefu kutokana na tarehe unayoweka.

## Ikiwa huujui

1. Tafuta tarehe ya mapema zaidi ambayo pochi ingeweza kupokea ZEC: kutoa fedha kwako kwa mara ya kwanza kutoka kwenye soko la kubadilishana sarafu, malipo ya zamani, au siku uliyosakinisha programu.
2. Tumia kifaa cha [Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday) kwenye wiki: weka tarehe ya makadirio na kifaa kitakupa urefu wa block.
3. Katika ZODL, tumia **Kadiria urefu wa block** wakati wa kurejesha pochi na uchague mwaka na mwezi ulipoanza kuitumia ([ZODL support](https://support.zodl.com/article/13-recovering-your-zodl-wallet)).
4. Vinginevyo, tumia urefu wa uboreshaji wa mtandao uliotokea kabla ya tarehe hiyo. Block yoyote iliyo kabla ya muamala wako wa kwanza itafaa, na hizi ni rahisi kuangalia:

| Uboreshaji | Urefu wa block | Tarehe (UTC) |
|---|---|---|
| Sapling | 419,200 | Oktoba 29, 2018 |
| Canopy | 1,046,400 | Novemba 18, 2020 |
| NU5 | 1,687,104 | Mei 31, 2022 |
| NU6 | 2,726,400 | Novemba 23, 2024 |
| NU6.1 | 3,146,400 | Novemba 24, 2025 |
| Ironwood (NU6.3) | 3,428,143 | Julai 28, 2026 |
| NU7 | 3,543,405 | Novemba 6, 2026 |

Urefu huu umetolewa katika ZIP za kila uboreshaji, na ukurasa wa [Network Upgrades](../start-here/network-upgrades) unaziorodhesha zote. Ili kupata makadirio yaliyo karibu zaidi, hesabu kurudi nyuma kutoka urefu unaojulikana: nafasi lengwa imekuwa sekunde 75 kwa block tangu Blossom mnamo Desemba 2019, takribani blocks 1,152 kwa siku ([ZIP 208](https://zips.z.cash/zip-0208)), na sekunde 25 tangu NU7, takribani 3,456 kwa siku ([ZIP 218](https://zips.z.cash/zip-0218)). Muda halisi wa blocks hutofautiana, kwa hiyo kadiria kwa tahadhari kuelekea blocks za mapema zaidi.

5. Ikiwa hujui kabisa, urefu wa kuwezesha wa Sapling, 419,200, ni wa mapema vya kutosha kwa fedha za faragha za pochi yoyote iliyorejeshwa kutoka kwa maneno ya kurejesha pochi. Funguo za faragha zinazotokana na mbegu ([ZIP 32](https://zips.z.cash/zip-0032)) huanza na Sapling, kwa sababu utokaji wa mbegu uliowahi kubainishwa kwa Sprout haukutumika kamwe. Hata hivyo, kuchanganua kuanzia hapo huchukua muda mrefu kwenye simu. zingo-cli pia hukubali `--birthday 0` ili ichanganue kuanzia mwanzo wa mnyororo, jambo ambalo README yake inasema ni la polepole. Anwani za uwazi zimekuwepo tangu uzinduzi, na pochi ya zcashd pia inaweza kuwa ya zamani kuliko Sapling; kitabu cha Zallet kinabainisha hili kinapoeleza jinsi uhamishaji wake wa zcashd unavyochagua urefu wa kuzaliwa.

## Kurekebisha urefu wa kuzaliwa uliochelewa mno

- **ZODL.** Rejesha tena ukitumia urefu wa kuzaliwa wa mapema zaidi. Hakikisha maneno yako ya kurejesha pochi yamehifadhiwa kama nakala ya akiba, weka upya programu kupitia menyu ya “...” (Zaidi > Mipangilio ya Hali ya Juu > Weka upya Zodl), kisha rejesha pochi ukitumia urefu wa mapema zaidi. Makala ya usaidizi ya ZODL kuhusu kuchanganua tena akaunti ya Keystone hutumia hatua hizi ([ZODL support](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)).
- **Keystone kwa kutumia ZODL.** Ukioanisha Keystone ambayo tayari ina ZEC na usakinishaji mpya wa ZODL, ZODL huonyesha tu fedha za Keystone tangu ulipoiunganisha. Suluhisho katika makala hiyo hiyo: weka upya, rejesha pochi kwa urefu wa kuzaliwa ulio wa mapema vya kutosha kufikia wakati ulipoanza kuweka fedha kwenye Keystone, badili simu iwe hali ya ndege mara moja, oanisha Keystone, kisha zima hali ya ndege na uache isawazishe.
- **Zkool.** Badili urefu wa kuzaliwa kwenye ukurasa wa kuhariri akaunti. Kisha Zkool husafisha data ya usawazishaji ya akaunti na kusawazisha tena kuanzia urefu mpya, na fedha zako hazipotei ([Zkool docs](https://hhanh00.github.io/zkool2/recipe/account.html)).
- **zingo-cli.** `rescan` husafisha data ya mnyororo na kusawazisha tena kuanzia urefu wa kuzaliwa uliohifadhiwa. Ili kutumia urefu wa kuzaliwa wa mapema zaidi, rejesha kwenye `--data-dir` mpya yenye `--birthday` ya chini, kwa sababu kurejesha kwenye saraka ambayo tayari ina pochi hushindwa ([zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)).

## Kuhamisha pochi ya zcashd kwenda Zallet

Zallet inapohamisha pochi ya zcashd, hukadiria urefu wa kuzaliwa kutokana na miamala yenyewe ya pochi. Kitabu cha Zallet kinaonya kuwa ikiwa zebrad haijasawazisha kupita blocks zenye miamala hiyo, katika baadhi ya hali uhamishaji unaweza kuchagua urefu wa kuzaliwa ulio baada ya historia ya pochi bila hitilafu yoyote, kwa mfano shughuli za kwanza zilipotokea kabla ya Overwinter. Acha zebrad ifikie ncha ya mnyororo kabla ya kuhamisha ([Zallet book](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)). Mwongozo wa uhamishaji wa [migration](../guides/migration-guide-zcashd-to-zebrad-zallet) unaeleza hatua zilizosalia.

## Kuihifadhi pamoja na nakala yako ya akiba

- Andika urefu wa block wa kuzaliwa kando ya maneno yako ya kurejesha pochi, pamoja na jina la programu ya pochi. ZODL huchukulia maneno 24 na urefu wa block kama nakala moja ya akiba.
- Ukiongeza akaunti baadaye, andika urefu wa kuzaliwa wa kila moja. Zallet huhifadhi mmoja kwa kila akaunti, na Zkool huhifadhi mmoja kwa kila akaunti.
- Urefu wa kuzaliwa ni nambari ya block tu. Hauwezi kutumia fedha au kufichua chochote, zaidi ya kutoa kidokezo cha wakati pochi ilipoundwa, lakini unahitajika unapofanya urejeshaji, kwa hiyo uuhifadhi pamoja na maneno hayo.

## Makosa ya Kawaida

- Kurejesha pochi ya zamani bila kuweka urefu wa kuzaliwa. Kwa mfano, Zkool hutumia urefu wa sasa unapofanya urejeshaji na kuacha sehemu hiyo wazi (huomba uthibitishe kwanza), kwa hiyo kila kitu cha zamani kitarukwa.
- Kukadiria urefu wa kuzaliwa kutoka tarehe na kuzungusha upande usiofaa. Daima zungusha kuelekea block ya mapema zaidi, kamwe si ya baadaye.
- Kudhani kuwa salio sifuri baada ya kurejesha pochi kunamaanisha fedha zimekwisha. Kwanza angalia urefu wa kuzaliwa.
- Kuanza kutoka block 0 au Sapling kwenye simu wakati unajua takribani ulipoanza. Hufanya kazi, lakini usawazishaji unaweza kuchukua muda mrefu zaidi ya inavyohitajika.
- Kuandika maneno ya kurejesha pochi lakini kuacha kuandika urefu wa kuzaliwa.

## Istilahi

| Istilahi | Maana rahisi |
|---|---|
| Birthday height | Block ambayo pochi huanza kuchanganua; unapaswa kuwa sawa na au chini ya muamala wa kwanza wa pochi |
| Block height | Nambari ya block kwenye mnyororo, kuanzia block ya mwanzo, ambayo ni block 0 |
| Trial decryption | Kujaribu kusimbua kila tokeo la faragha kwa funguo zako ili kuona lipi ni lako |
| Rescan | Kufuta data iliyosawazishwa ya pochi na kuchanganua tena mnyororo kuanzia urefu uliochaguliwa |
| Note commitment tree | Rekodi ya on-chain ya madokezo ya faragha; pochi huhitaji hali yake ili kuthibitisha, wakati wa kutumia dokezo, kwamba lipo |

## Maswali Yanayoulizwa Mara kwa Mara

Je, urefu wa kuzaliwa ni sehemu ya maneno yangu ya kurejesha pochi? Hapana. Maneno ya BIP 39 husimba tu data nasibu na jumla hakiki. Andika urefu wa kuzaliwa kando.

Nimerejesha pochi yangu na salio ni sifuri. Je, fedha zangu zimepotea? Si lazima. Ikiwa urefu wa kuzaliwa ulioweka ni wa baadaye kuliko malipo uliyopokea, pochi haikuchanganua kamwe blocks hizo. Rejesha pochi au changanua tena ukitumia urefu wa mapema zaidi, kama ilivyoelezwa hapo juu.

Je, pochi ya kutazama pekee pia inahitaji urefu wa kuzaliwa? Ndiyo. Zkool huomba urefu wa kuzaliwa unaporejesha akaunti kutoka kwa ufunguo, na zingo-cli inahitaji `--birthday` pamoja na `--viewkey`. Tazama [Viewing Keys](../zcash-tech/viewing-keys).

Je, ni tatizo ikiwa urefu wangu wa kuzaliwa umeanza mapema mno? Ni suala la muda na data tu. Hakuna kinachokosekana.

Je, mtu anaweza kutumia urefu wangu wa block wa kuzaliwa kunidhuru? Peke yake ni nambari ya block tu. Haitoi ufikiaji wa fedha au miamala; kwa kiwango cha juu, hutoa kidokezo cha wakati ulipoanza kutumia pochi.

## Jipime

Unarejesha pochi uliyoanza kutumia mara ya kwanza Machi 2024, kisha unaweka urefu wa NU6, 2,726,400, kama urefu wa kuzaliwa. Utaona nini?

<details>
<summary>Jibu</summary>

NU6 ilianza kutumika Novemba 2024, baada ya malipo yako ya kwanza, kwa hiyo kila kitu kilichopokelewa kabla ya block 2,726,400 hakitaonekana kwenye salio na historia. Urefu wa NU5, 1,687,104 (Mei 2022), ungekuwa chaguo salama. Rejesha tena ukitumia urefu huo au mwingine uliotangulia Machi 2024.
</details>

### Nyenzo

- [ZIP 326: NU6.3 Matokeo kwa Pochi](https://zips.z.cash/zip-0326), ufafanuzi wa urefu wa block wa kuzaliwa na kanuni za uchanganuzi wa mabwawa ya Orchard na Ironwood (rasimu)
- [ZIP 307: Itifaki ya Light Client ya Kutambua Malipo](https://zips.z.cash/zip-0307)
- [ZIP 32: Pochi za Kiamuzi za Kihierarkia za Faragha](https://zips.z.cash/zip-0032)
- [BIP 39: Msimbo wa Maneno kwa Kutengeneza Funguo za Kiamuzi](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)
- [ZODL support: Kuhifadhi nakala ya maneno yako ya kurejesha pochi ya Zodl](https://support.zodl.com/article/12-backing-up-zodl)
- [ZODL support: Kurejesha pochi yako ya Zodl](https://support.zodl.com/article/13-recovering-your-zodl-wallet)
- [ZODL support: Kuchanganua tena pochi iliyopo ya Keystone](https://support.zodl.com/article/31-rescanning-an-existing-keystone-wallet)
- [Zkool docs: Kidhibiti cha Akaunti](https://hhanh00.github.io/zkool2/guide/accounts.html) na [Hariri Akaunti](https://hhanh00.github.io/zkool2/recipe/account.html)
- [zingo-cli README](https://github.com/zingolabs/zingolib/blob/dev/bin/cli/README.md)
- [Zallet book: Kuhifadhi Nakala](https://zcash.github.io/zallet/guide/backup.html) na [Kuhamisha pochi ya zcashd](https://zcash.github.io/zallet/cli/migrate-zcashd-wallet.html)
- [`AccountBirthday`](https://docs.rs/zcash_client_backend/latest/zcash_client_backend/data_api/struct.AccountBirthday.html) katika zcash_client_backend
- Urefu wa kuwezesha: [ZIP 205](https://zips.z.cash/zip-0205), [ZIP 251](https://zips.z.cash/zip-0251), [ZIP 252](https://zips.z.cash/zip-0252), [ZIP 253](https://zips.z.cash/zip-0253), [ZIP 255](https://zips.z.cash/zip-0255), [ZIP 258](https://zips.z.cash/zip-0258), [ZIP 259](https://zips.z.cash/zip-0259)
- [Wallet Birthday tool](https://zechub.wiki/tools?tool=wallet-birthday) kwenye wiki ya ZecHub

### Tazama pia

[Zcash Usawazishaji wa Pochi](../zcash-tech/zcash-wallet-syncing)

[Kurejesha Fedha](../using-zcash/recovering-funds)

[Maneno ya Mbegu ya Mnemoniki](../zero-to-zero-knowledge/mnemonic-seed-phrases)

[Viewing Keys](../zcash-tech/viewing-keys)

[Maboresho ya Mtandao](../start-here/network-upgrades)

[Pochi](../using-zcash/wallets)

[Kifaa cha Wallet Birthday](https://zechub.wiki/tools?tool=wallet-birthday)
