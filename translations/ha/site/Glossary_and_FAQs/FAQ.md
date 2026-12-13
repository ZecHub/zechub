# Tambayoyin da Aka Fi Yawan Yi

Jerin tambayoyin da aka fi yawan yi game da Zcash. Don warware matsalolin manhajar client ta Zcash, ku duba [jagorar warware matsalolin hukuma](https://zcash.readthedocs.io/en/latest/rtd_pages/troubleshooting_guide.html).

## Amsoshi cikin sauri

<FaqGlance items='[{"label":"Sayi ZEC","text":"A dandalan ciniki, DEXs ko dandalan swap.","href":"#how-can-i-acquire-zcash"},{"label":"Sirrin kudi (privacy)","text":"Mu'amalolin kudi masu kariya ta sirri suna ɓoye mai aikawa, adadi da mai karɓa.","href":"#is-zcash-really-private"},{"label":"zcashd","text":"An daina amfani da shi. Ku gudanar da Zebra, Zaino da Zallet a maimakonsa.","href":"#zcashd-stopped-working-what-do-i-run-now"},{"label":"Ironwood","text":"Yana aiki tun daga 28 ga Yuli 2026. Ana iya buƙatar a matsar da kuɗin da ke cikin rukunin masu kariya ta sirri.","href":"#what-is-ironwood-and-do-i-need-to-do-anything"}]' />

## Abubuwan da ake buƙatar sani

<FaqItem q="Menene Zcash?">

Zcash kuɗin dijital ne mai saurin mu'amalolin kudi (transactions), na sirri, kuma mai ƙarancin kudin sarrafa mu'amala (fees). Sirrin kudi shi ne ginshiƙin Zcash. Ya fara amfani da zero-knowledge proofs wajen ɓoye dukkan mu'amalolin kudi.

Akwai wallet da dama don biyan kuɗi nan take ta wayar hannu, cikin tsaro da sirri: [Wallets](/using-zcash/wallets)

</FaqItem>

<FaqItem q="Ta yaya zan iya samun Zcash?">

Kuna iya sayen ZEC a [dandalan musayar kuɗi masu kula da kadarori](/using-zcash/custodial-exchanges), [DEXs](/using-zcash/dex), ko [dandalan swap na tsakiya](/using-zcash/centralized-swaps).

Haka kuma, kuna iya sayen Zcash kai tsaye daga wani mutum, ko samun sa ta hanyar hakar kudaden dijital.

</FaqItem>

<FaqItem q="Mene ne bambancin Zcash da sauran kuɗaɗen kirifto?">

Zcash ya fi Bitcoin ko Ethereum sirri sosai a asali. Yana da gajerun lokutan tubalin bayanai (sakan 25 tun bayan kunna NU7 a Nuwamba 2026, maimakon sakan 75 a baya), ƙarancin kudin sarrafa mu'amala, da sabuntawa akai-akai.

Masu amfani za su iya zaɓar mu'amalolin kudi na **Bayyane ga jama'a (Transparent)** ko **Masu kariya ta sirri (Shielded)**. Don ƙarin bayani, ku duba [Tsarin Halittar da ke da Kariyar Sirri](https://electriccoin.co/blog/shielded-ecosystem).

</FaqItem>

<FaqItem q="Shin Zcash na da Sirrin kudi da gaske?">

**Eh.** Zcash yana ɓoye bayanan mai aikawa, adadi da mai karɓa a mu'amalolin kudi masu kariya ta sirri.

Zcash **ba ya**:

- Ɓoye mu'amalolin kudi masu sa hannun mutane da yawa (ana jiran haɗa FROST)
- Karewa daga alaƙa da mu'amalolin kudi bayyane ga jama'a
- Ɓoye adireshoshin IP

Ƙarin karatu: [Tsarin Halittar da ke da Kariyar Sirri](https://web.archive.org/web/20260903010654/https://electriccoin.co/blog/shielded-ecosystem/)

</FaqItem>

<FaqItem q="How is the Zcash protocol governed?">

Ana tafiyar da yarjejeniyar ta hanyar tsarin **Shawarwarin Inganta Zcash (ZIP)**. Kowa na iya gabatar da daftarin ZIP. Al'umma tana tattauna daftarin, sannan editocin ZIP su amince da shi ko su ƙi:

- [Daira Hopwood](https://twitter.com/feministPLT) (Electric Coin Company)
- [Deirdre Connolly](https://twitter.com/durumcrustulum) (Zcash Foundation)

Ana rubuta shawarwarin da aka amince da su a cikin ƙayyadaddun bayanai, sannan a tabbatar da su a kan blockchain idan cibiyar sadarwar ta amince da su.

</FaqItem>

## Aikawa da karɓa

<FaqItem q="Ina mu'amalar kudina?">

Da farko ku karanta [jagorarmu kan masu binciken block](/guides/blockchain-explorers). Sannan ku duba [Zcash Block Explorer](https://mainnet.zcashexplorer.app).

Babu ƙayyadadden lokacin ƙarewa na mintuna 25 ko na'urar dawo da kuɗi ta atomatik. Ku duba tsayin tubalin bayanai na ƙarewar da wallet ɗinku ya rubuta, da kuma ko an haƙo ainihin kuɗin da kuka aika. Idan ya ƙare ba tare da an haƙo shi ba, ba a kammala shi a kan blockchain ba; ƙarewar ba ta haifar da mu'amalar dawo da kuɗi. Ku bar wallet ɗin ya daidaita bayanansa kafin ku bi shawarwarinsa na sake gwadawa. Ku duba [warware matsalolin mu'amalolin kudi](/using-zcash/transactions#troubleshooting-stuck-transactions) da [ZIP 203](https://zips.z.cash/zip-0203).

**Dalilan da aka saba sa mu'amalar kudi ba ta bayyana:**

- Katsewar haɗin intanet
- Kudin sarrafa mu'amala ya yi ƙasa sosai
- Cunkoson cibiyar sadarwa
- Yawan bayanan shigarwa bayyane ga jama'a (sun yi girma sosai)

**Shawarwari don samun nasara:**

- Ku yi amfani da haɗin intanet mai karko
- Ku biya kuɗin da aka saba (ko fiye idan kuna son fifiko)
- Ku jira, sannan ku sake gwadawa daga baya
- Ku rage yawan bayanan shigarwa don mu'amalar ta kasance ƙarama

</FaqItem>

## Manhajoji da sabuntawa

<FaqItem q="zcashd ya daina aiki, me zan gudanar yanzu?">

An daina amfani da zcashd. Sigar 6.20.0 ta kashe kanta a tubalin bayanai mai lamba 3417100 a ranar 18 ga Yuli 2026, kuma ba ta taɓa tallafa wa Ironwood (NU6.3) ba, saboda haka babu wata sigar baya da za a iya sabuntawa zuwa gare ta.

Ku gudanar da tarin manhajojin Z3 a maimakonsa. Manhajoji uku sun raba ayyukan da a baya zcashd ke yi shi kaɗai:

- **[Zebra](/zcash-tech/zebra-full-node)** na tantance chain
- **[Zaino](/zcash-tech/zaino)** na tsara bayanansa da kuma samar da bayanan wallet
- **[Zallet](/zcash-tech/zallet)** na riƙe kuɗinku

[Zakura](/zcash-tech/zakura-node) wani zaɓi ne na full node. Haka kuma, yana gudanar da zcashd a samansa, wanda ke taimakawa idan wasu manhajoji har yanzu suna buƙatar tsohuwar hanyar sadarwa.

Ku fara da [jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet).

</FaqItem>

<FaqItem q="Ta yaya zan matsar da wallet dina na zcashd zuwa Zallet?">

Zallet yana ƙaurar da `wallet.dat` da ake da shi, saboda haka za ku riƙe kuɗinku da adireshoshinku.

Ku fara da adana kwafin ajiyar `wallet.dat`, sannan ku bi [jagorar ƙaura](/guides/migration-guide-zcashd-to-zebrad-zallet). Ku riƙe wannan kwafin ajiyar har sai kun tabbatar da ma'aunin kuɗinku a Zallet.

[Zallet jagorar taƙaitacciyar amfani](/using-zcash/zallet-quick-reference-guide) tana ƙunshe da umarnin ayyukan yau da kullum bayan kun ƙaura.

</FaqItem>

<FaqItem q="Menene Ironwood, kuma akwai abin da ya kamata in yi?">

Ironwood sabunta dokokin Zcash ne mai lamba NU6.3, wanda ya fara aiki a mainnet tun daga tubalin bayanai mai lamba 3,428,143 a ranar 28 ga Yuli 2026. Yana ƙara sabon pool mai kariya ta sirri wanda aka gina bisa gyararren circuit, kuma yana rufe tsohon pool na [Orchard](/using-zcash/shielded-pools), don haka kowa zai iya tabbatar da cewa ba a ƙirƙiri ZEC ta jabu ba.

**Idan kuna riƙe da kuɗi masu kariya ta sirri, ana iya buƙatar a matsar da su.** Kuɗi na fita daga Orchard ne kawai ta [tsarin daidaita kudin shiga da fita](/zcash-tech/the-turnstile), kuma wallet daban-daban suna aiwatar da matsarwar a lokuta da hanyoyi mabambanta. Ku tambayi mai samar da wallet ɗinku kafin ku matsar da wani abu da hannu.

Ku karanta [Ironwood](/zcash-tech/ironwood) don sanin abin da ya sauya da dalilinsa.

</FaqItem>

<FaqItem q="Wane full node ya kamata in gudanar?">

**[Zebra](/zcash-tech/zebra-full-node)** shi ne wanda ya maye gurbin zcashd kai tsaye, kuma shi ne node da jagorar ƙaura ta yi zato za ku yi amfani da shi. Ku zaɓe shi sai dai idan kuna da dalilin yin akasin haka.

**[Zakura](/zcash-tech/zakura-node)** wani nau'in aiwatarwa ne da aka tsara don aiki a babban sikeli, tare da saurin daidaita bayanai da kuma ikon rage tubalan bayanai na asali. Ku zaɓe shi idan kuna buƙatar waɗannan fasaloli, ko kuma idan kun dogara da manhajar da har yanzu ke sadarwa da zcashd.

Dukansu suna tantance chain iri ɗaya, saboda haka zaɓin na yadda za a gudanar da su ne, ba na yarjejeniyar nodes ba.

</FaqItem>

<FaqItem q="A ina zan duba ma'anar kalmar da ke cikin bayanin sabuntawa?">

Ku duba [Zcash Library](/glossary-and-faqs/zcash-library). Ya ƙunshi manhajojin node da wallet, rukunin ZEC masu kariya ta sirri, da lambobin ZIP da aka fi gani.

</FaqItem>

## Wasu kuskuren fahimta da aka saba yi

| Kuskuren fahimta | Amsa madaidaiciya |
| --- | --- |
| Shin Zcash kuɗi ne na tsakiya? | A'a. Yarjejeniyar alamar kasuwanci tana hana Zcash Foundation ko ECC yin aiki da abin da ya saɓa wa yarjejeniyar al'umma. An tabbatar da cewa tsarin tafiyar da mulki rarrabe ne (duba [Messari rahoto](https://messari.io/report/decentralizing-zcash)). Kuri'un al'umma, ZecHub, da Zcash Foundation A/V Club duk suna ba mutane dama su shiga cikin harkokin. |
| Shin Zcash yana da wata hanya ta ɓoye bayanai? | A'a. Babu wata hanyar ɓoye bayanai a cikin Zcash ko wata manhajar sirrin bayanan da muka gina, kuma ba za ta taɓa kasancewa ba. |
| Shin kamfani ne ke iko da Zcash? | Ba daidai ba ne. Ko da yake muna haɗin gwiwa da kamfanoni kan bincike, Zcash na ci gaba da jajircewa wajen rarraba iko. Ƙungiyoyi masu cin gashin kansu da dama suna aiki tare don tabbatar da haƙƙin mallakar kuɗi da sirrin kudi. |
| Zcash yana da ƙarancin sirrin kudi idan aka kwatanta da sauran kuɗaɗen sirri | A'a. Sirrin kudi irin na Monero/Grin ya dogara da bayanan yaudara (waɗanda za a iya gano su). Zcash yana ɓoye dukkan bayanan mu'amalolin kudi masu kariya ta sirri, don haka ba za a iya bambance kowace mu'amala ta pool da sauran ba. Ku duba [Ba Sirri Ya Isa Ba?](https://electriccoin.co/blog/not-private-enough-mixers-and-decoys-wont-protect-you-for-long/). |

**An sabunta ta ƙarshe:** Oktoba 2026
**Kuna son bayar da gudummawa?** [Gyara wannan shafi a kan GitHub](https://github.com/ZecHub/zechub/edit/main/site/Glossary_and_FAQs/FAQ.md)
