<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Sapling.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Hariri Ukurasa"/>
</a>

# Sapling

Sapling ilianza kufanya kazi kwenye mainnet ya Zcash katika block ya 419,200 (Oktoba 29, 2018, 02:15 UTC).

> **Rekodi ya kihistoria.** Ukurasa huu unaeleza Sapling jinsi ilivyokuwa ilipoanza kutumika Oktoba 29, 2018. Maboresho ya baadaye ya mtandao huenda yalibadilisha sheria hizi. Kwa hali ya sasa, angalia [Maboresho ya Mtandao](/start-here/network-upgrades).

Sapling ulikuwa uboreshaji mkuu wa pili wa mtandao wa Zcash, ulioanza kutumika katika maadhimisho ya miaka 2 ya Zcash. Ulikuwa hard fork ya makubaliano iliyobuni upya jinsi miamala ya faragha inavyoundwa. Utekelezaji wake umefafanuliwa katika ZIP 205, sheria mpya za sahihi za miamala katika ZIP 243, na zote mbili zimejengwa juu ya ZIP 200, utaratibu wa uboreshaji wa mtandao. Maelezo kamili yanapatikana katika Zcash Maelezo ya Itifaki. Electric Coin Company ilitengeneza uboreshaji huo na kutoa toleo la kwanza lililounga mkono, zcashd 2.0.0, mnamo Agosti 2018. Kwenye mnyororo, mtandao hutambua sheria za Sapling kwa kutumia kitambulisho cha tawi la makubaliano.

## Kwa muhtasari

| | |
|---|---|
| **Ilianza kutumika** | Block ya 419,200 ya mainnet, Oktoba 29, 2018, 02:15 UTC |
| **Pia huitwa** | Uboreshaji wa Mtandao wa 2, uboreshaji wa pili wa mtandao wa Zcash |
| **Uliotekelezwa kupitia** | [ZIP 205](https://zips.z.cash/zip-0205), pamoja na [ZIP 243](https://zips.z.cash/zip-0243) kwa sahihi za miamala; ulitolewa katika zcashd 2.0.0 (Agosti 2018) |
| **Kitambulisho cha tawi la makubaliano** | 76b809bb |
| **Mabadiliko makuu** | Saketi za Spend na Output, anwani mseto, funguo za kutazama, utoaji wa thibitisho kutenganishwa na utiaji sahihi |
| **Gharama kwa muamala wa faragha** | Sekunde chache na takriban MB 40 za kumbukumbu, kulingana na Electric Coin Company |
| **Usanidi unaoaminika** | Sherehe ya awamu mbili ya washiriki wengi (Powers of Tau, kisha MPC ya Sapling) |

## Kwa nini ni muhimu

Kabla ya Sapling, kufanya malipo ya faragha kweli kulimaanisha kusubiri dakika kadhaa huku kompyuta yako ikitumia gigabaiti za kumbukumbu kujenga thibitisho. Hilo lilikuwa polepole mno na lilihitaji rasilimali nyingi mno kwa watu wengi, kwa hiyo watumiaji wengi, masoko ya kubadilishana sarafu na maduka hawakutumia miamala ya faragha, na badala yake walituma ZEC waziwazi. Sapling ilipunguza kazi hiyo hadi sekunde chache na takriban megabaiti 40 za kumbukumbu. Mabadiliko hayo pekee ndiyo yaliyofanya ZEC za faragha zitumike kwa vitendo katika maisha ya kila siku, kwenye simu za kawaida na hardware wallets.

## Mfano wa kufananisha

Sprout alikuwa mjumbe wa siri aliyebeba kila barua kwa miguu kuvuka nchi nzima — faragha kabisa, lakini polepole na yenye kuchosha. Sapling alimfanya mjumbe huyo huyo awe mwendesha baiskeli mwenye mkoba mwepesi: bado ni wa faragha, lakini sasa ana kasi ya kutosha kwa usafirishaji wa kila siku. Na funguo mpya za kutazama ni kama kumpa mkaguzi dirisha wazi la kuona daftari la kumbukumbu la mjumbe bila kumpa kamwe funguo za shehena.


## Yaliyobadilika

Kiini cha Sapling ni njia ya haraka zaidi ya kujenga thibitisho la maarifa sifuri linaloweka muamala wa faragha kuwa wa siri. Muundo wa awali wa Sprout ulitumia saketi moja ya kutoa thibitisho (saketi ya JoinSplit), ambayo ilikuwa polepole na ilitumia kumbukumbu nyingi. Sapling iliibadilisha kwa saketi mbili zilizoundwa kwa kazi mahususi, saketi ya Spend na saketi ya Output, zilizoelezwa katika Zcash Maelezo ya Itifaki. Matokeo yake ni kupungua kwa kiasi kikubwa kwa gharama. Kulingana na Electric Coin Company, muamala wa faragha unaweza kutengenezwa kwa sekunde chache tu na kwa kutumia takriban megabaiti 40 za kumbukumbu. Kiwango cha msingi cha Sprout kabla ya Sapling kilihitaji rasilimali nyingi zaidi, takriban dakika kadhaa na gigabaiti kadhaa za kumbukumbu (takwimu za upande wa Sprout ni za kukadiria, na ukurasa huu hautoi chanzo halisi cha takwimu hizo).

![Sprout versus Sapling shielded transaction cost](/content-images/sapling-before-after-a045b0b48f.webp)

## Funguo mpya

Sapling pia ilianzisha seti mpya ya anwani na funguo za faragha. Ufunguo mmoja unaweza kuzalisha anwani nyingi mseto, ambazo ni anwani tofauti za malipo ambazo mtazamaji wa nje hawezi kuzihusisha. Sapling pia iliongeza funguo za kutazama: ufunguo kamili au ufunguo wa kutazama unaoingia hukuwezesha kushiriki uwezo wa kuona maelezo ya miamala ya pochi bila kumpa mtu uwezo wa kutumia pesa zake. Hili ni muhimu kwa ukaguzi, uhasibu au kuthibitisha tu kwamba malipo yalifanyika.

Mabadiliko mengine yanayohusiana ni kwamba Sapling ilitenganisha kazi ya kujenga thibitisho na kazi ya kutia sahihi muamala. Kifaa kinachounda thibitisho la maarifa sifuri hakihitaji tena kuwa kifaa chenye mamlaka ya kutumia pesa. Utenganisho huu ndio unaowezesha hardware wallet kuhifadhi ufunguo wako wa kutumia pesa ukiwa umetengwa, huku kifaa kingine kikifanya kazi nzito zaidi ya kutoa thibitisho.

![Proving device hands the proof to a separate signing device](/content-images/sapling-decoupled-spend-6fceca13a2.webp)

## Usanidi unaoaminika

Saketi za Sapling zinategemea seti ya vigezo vya umma ambavyo vilihitaji kuzalishwa kwa uangalifu. Ikiwa mhusika mmoja angevizalisha peke yake na kuhifadhi data ya siri iliyobaki (“taka zenye sumu”), mhusika huyo angeweza kughushi mathibitisho. Ili kuzuia hili, vigezo hivyo vilitokana na sherehe ya awamu mbili iliyohusisha washiriki wengi. Awamu ya 1, iliyoitwa Powers of Tau, haikuhusishwa na saketi yoyote mahususi, yaani, haikufungamana na saketi mahususi za Sapling. Awamu ya 2, MPC ya Sapling, ilihusishwa na saketi mahususi. Kila awamu hubaki salama mradi tu angalau mshiriki mmoja alikuwa mwaminifu na akaharibu taka zake zenye sumu; kwa hiyo, sherehe hushindwa tu ikiwa kila mshiriki atashirikiana na wengine kufanya udanganyifu.

## Jinsi ilivyoanza kutumika

Sapling ilifuata Overwinter, uboreshaji wa Juni 2018 uliotayarisha utaratibu wa uboreshaji wa mtandao. Electric Coin Company iliweka urefu wa block ya kuanza kutumika kwenye mainnet katika zcashd 2.0.0, iliyotolewa Agosti 2018, na mtandao ukabadilisha sheria na kufuata za Sapling wakati block ya 419,200 ilipochimbwa. Kwenye mnyororo, wakati huo unaashiriwa na kitambulisho cha tawi la makubaliano la Sapling.

![Timeline from Zcash launch to Sapling activation](/content-images/sapling-timeline-6cad184c30.webp)

## Makosa ya Kawaida

- **Kudhani kwamba malipo ya faragha yaliweza kutumika kila wakati.** Kabla ya Sapling, ujenzi wa thibitisho ulichukua dakika kadhaa na gigabaiti za kumbukumbu, kwa hiyo watumiaji wengi, masoko ya kubadilishana sarafu na maduka hawakutumia kabisa miamala ya faragha.
- **Kuzichukulia anwani za Sapling kuwa sawa na za Sprout.** Sapling ilianzisha aina zake za anwani na funguo (pamoja na anwani mseto na funguo za kutazama); funguo za Sprout haziwezi kutumika pamoja na anwani za Sapling.
- **Kuamini kwamba usanidi unaoaminika ulikuwa “siri ya kampuni moja”.** Ulikuwa sherehe ya washiriki wengi: mathibitisho yangeweza kughushiwa tu ikiwa kila mshiriki angeshirikiana na wengine kufanya udanganyifu.
- **Kudhani kwamba Sapling ilibadilisha utoaji wa sarafu au salio.** Ilibadilisha jinsi miamala ya faragha inavyoundwa — hakuna kiasi cha ZEC kilichoathiriwa.
- **Kudhani kwamba utoaji wa thibitisho na utiaji sahihi lazima ufanyike kwenye kifaa kimoja.** Utenganisho wa Sapling ndio hasa unaowezesha hardware wallets kuweka funguo za kutumia pesa zikiwa zimetengwa huku kifaa kingine kikijenga mathibitisho.


## Yaliyofuata

Maboresho mawili ya baadaye yalibadilisha mabwawa ya faragha yanayozunguka Sapling:

- **Canopy (Novemba 18, 2020)** ilizuia thamani mpya kuingia kwenye bwawa la zamani la Sprout. Angalia [Canopy](/zcash-tech/canopy).
- **NU5 (Mei 31, 2022)** iliongeza bwawa la Orchard, ambalo halihitaji usanidi unaoaminika, na Anwani Zilizounganishwa zinazoweza kuwa na vipokezi vya Sapling na Orchard pamoja. Angalia [NU5](/zcash-tech/nu5).

Ukurasa wa [Halo](/zcash-tech/halo) unaeleza mfumo wa thibitisho ulio nyuma ya Orchard.

## Kamusi

| Neno | Maana kwa lugha rahisi |
|---|---|
| Muamala wa faragha | Muamala wa Zcash wa faragha unaoficha mtumaji, mpokeaji na kiasi. |
| Sprout | Itifaki ya awali ya faragha ambayo Zcash ilizinduliwa nayo; ilikuwa polepole na ilihitaji rasilimali nyingi zaidi kuliko Sapling. |
| Saketi za Spend na Output | Saketi mbili mpya za kutoa Sapling zilizochukua nafasi ya saketi moja ya JoinSplit ya Sprout. |
| Anwani mseto | Mojawapo ya anwani nyingi za malipo zisizoweza kuhusishwa ambazo unaweza kuzalisha kutoka kwa ufunguo mmoja. |
| Viewing Key | Ufunguo unaomwezesha mtu kuona miamala ya pochi bila kutumia pesa kutoka humo. |
| Kitambulisho cha tawi la makubaliano | Msimbo mfupi unaoiambia mtandao ni sheria za uboreshaji upi ambazo muamala unafuata. |

## Maswali ya Kawaida

<FaqItem q="Je, Sapling ilibadilisha kiasi cha ZEC ninachomiliki?">

Hapana. Sapling ilibadilisha jinsi miamala ya faragha inavyoundwa, si kiasi cha ZEC ambacho mtu yeyote anamiliki wala jumla ya sarafu zilizopo. Salio lako halikuathiriwa.

</FaqItem>

<FaqItem q="Je, ZEC yangu bado ni ya faragha baada ya Sapling?">

Ndiyo, na sasa inatumika kwa urahisi zaidi. Sapling ilihifadhi faragha imara ya miamala ya faragha na kuifanya iwe ya haraka na nafuu kiasi cha kutumika kweli. Pesa za faragha zinaendelea kufichwa kama awali.

</FaqItem>

<FaqItem q="Je, ninahitaji kufanya chochote?">

Huhitaji kuchukua hatua yoyote ukiwa mmiliki. Sapling ulikuwa uboreshaji wa mtandao uliopitishwa na programu za pochi na node. Pochi za kisasa tayari zinaunga mkono anwani za Sapling.

</FaqItem>

<FaqItem q="Kuna tofauti gani kati ya Sprout na Sapling?">

Sprout ulikuwa itifaki ya kwanza ya faragha na ulitumia saketi moja ya kutoa thibitisho iliyokuwa polepole na kutumia kumbukumbu nyingi. Sapling iliubadilisha kwa saketi za Spend na Output za kasi zaidi, ikaongeza funguo za kutazama na anwani mseto, na kufanya miamala ya faragha iwe nyepesi kiasi cha kutumika kwenye simu na hardware wallets.

</FaqItem>

<FaqItem q="Kwa nini baadhi ya vyanzo vinasema Oktoba 28 na vingine Oktoba 29?">

Urefu wa block ya kuanza kutumika uliwekwa mapema ili kulenga Oktoba 28, 2018. Block iliyosababisha mabadiliko hayo, block ya 419,200, ilichimbwa katika saa za alfajiri za Oktoba 29 kwa saa za UTC. Katika maeneo mengi ya saa za ndani, wakati huo bado ulikuwa Oktoba 28. Kwa vyovyote vile, ni block ileile na wakati uleule.

</FaqItem>

<FaqItem q="Ufunguo wa kutazama ni nini?">

Ufunguo wa kutazama hukuwezesha kushiriki ufikiaji wa kusoma wa pochi ya faragha. Mtu aliye na ufunguo kamili au ufunguo wa kutazama unaoingia anaweza kuona maelezo ya miamala ya pochi lakini hawezi kutumia pesa zake. Angalia [Funguo za kutazama](/zcash-tech/viewing-keys) ili kupata maelezo zaidi.

</FaqItem>

## Jipime

**Chini ya Sprout, kwa nini watu wengi waliepuka miamala ya faragha, na Sapling ilitatua tatizo hilo vipi?**

Chini ya Sprout, kujenga muamala wa faragha kulichukua dakika kadhaa na kutumia gigabaiti za kumbukumbu, kwa hiyo kulikuwa polepole na kulihitaji rasilimali nyingi mno kwa watumiaji wengi, masoko ya kubadilishana sarafu na maduka. Sapling ilianzisha saketi za Spend na Output za kasi zaidi zilizopunguza kazi hiyo hadi sekunde chache na takriban megabaiti 40, na kufanya miamala ya faragha iweze kutumika kwenye simu za kawaida na hardware wallets.

## Rasilimali

- - [ZIP 205: Utekelezaji wa Sapling Uboreshaji wa Mtandao](https://zips.z.cash/zip-0205)
- - [ZIP 243: Uthibitishaji wa Sahihi za Miamala kwa Sapling](https://zips.z.cash/zip-0243)
- - Ukurasa wa uboreshaji wa [Zcash Sapling](https://z.cash/upgrade/sapling/)
- - [Electric Coin Company: Tangazo la Sapling](https://electriccoin.co/blog/sapling/)
- - [Electric Coin Company: Tunatangaza MPC ya Sapling](https://electriccoin.co/blog/sapling-mpc/)

## Tazama pia

- - [Mabwawa ya Faragha](/using-zcash/shielded-pools)
- - [Funguo za kutazama](/zcash-tech/viewing-keys)
- - [zk-SNARKs](/zcash-tech/zk-snarks)
- - [Zcash Maboresho ya Mtandao](/start-here/network-upgrades)
- - [Pochi](/using-zcash/wallets)
- - [Electric Coin Company](/zcash-organizations/electric-coin-company)

## Kurasa Zinazohusiana

- [Funguo za kutazama](./Viewing_Keys.md) — kipengele cha kushiriki ukaguzi kilichoanzishwa na Sapling
- [Sprout](./Sprout.md) — itifaki ya awali ya faragha iliyobadilishwa na Sapling
- [Blossom](./Blossom.md) — uboreshaji uliofuata katika mfululizo huu (muda wa block, si usimbaji fiche)
- [zk_SNARKS](./zk_SNARKS.md) — teknolojia ya maarifa sifuri iliyo nyuma ya saketi hizo

---

Mfululizo: [Faharasa ya Maboresho ya Mtandao](/start-here/network-upgrades) · Iliyotangulia: [Overwinter](/zcash-tech/overwinter) · Inayofuata: [Blossom](/zcash-tech/blossom)
