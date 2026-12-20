<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Overwinter.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Overwinter

> Overwinter ya fara aiki a mainnet na Zcash a tubalin bayanai na 347,500 (26 ga Yuni, 2018 UTC).

## A taƙaice

* Overwinter shi ne sabunta dokokin Zcash na farko na Zcash, wanda aka kunna a tubalin bayanai na 347,500 a ranar 26 ga Yuni, 2018 (UTC).
* Bai ƙara wani fasali na kariyar sirri ba. Aikin shi ne tabbatar da cewa za a iya fitar da kowane sabuntawa na gaba cikin aminci.
* Tsarin Sabunta Dokokin Zcash (ZIP 200) yana bai wa kowane sabuntawa ID na reshen yarjejeniyar nodes da tsayin tubalin bayanai na kunnawa.
* Kariyar sake aikawa ta ɓangarori biyu (ZIP 143) tana ɗaure kowane tabbacin dijital da reshe guda, don kada a sake amfani da mu'amalar kudi a wani reshe.
* Ƙarewar mu'amalar kudi (ZIP 203) tana cire mu'amalar kudi daga mempool idan ba a haƙa ta ba kafin tsayin tubalin bayanai da aka ƙayyade.

## Bayani na asali

Abin da za ku koya: yadda Zcash ya koyi sauya dokokinsa cikin aminci, da kuma dalilin da ya sa wannan tushe ya ba da damar kowane sabuntawa na gaba, tun daga Sapling.

Overwinter sabunta dokokin Zcash ne na Zcash [network upgrade](../start-here/network-upgrades), na farko bayan ƙaddamar da network ɗin. An fayyace shi a cikin shawarwarin inganta Zcash da dama: Zcash Improvement Proposals: [ZIP 200](https://zips.z.cash/zip-0200), [ZIP 201](https://zips.z.cash/zip-0201), [ZIP 202](https://zips.z.cash/zip-0202), [ZIP 203](https://zips.z.cash/zip-0203), da [ZIP 143](https://zips.z.cash/zip-0143). Overwinter bai ƙara wani sabon fasalin kariyar sirri ba. A maimakon haka, ya ƙarfafa yarjejeniyar domin a iya fitar da sabuntawa na gaba cikin aminci. An rubuta bayanan sabuntawar a cikin [Electric Coin Company](../zcash-organizations/electric-coin-company) da ke shafin sabuntawar Zcash na hukuma.

Dalilin da ya sa wannan yake da muhimmanci. Sauya dokokin sarkar tubalan da ke aiki yana da haɗari. Idan aka yi kuskure, nau'ikan network guda biyu za su iya saɓa wa juna, ko kuma a iya kwafa mu'amalar kudi da aka yi don chain ɗaya zuwa wani. Kafin Overwinter, Zcash ba shi da daidaitacciyar hanya mai kariya daga sake aikawa don daidaita sauyin dokoki. Overwinter ya gyara wannan. Ya samar wa Zcash da tsari na hukuma don sabuntawa, kuma mafi muhimmanci, kariya daga sake aikawa ta ɓangarori biyu, don kada a sake aikawa da mu'amalar kudi da ta dace da tsarin dokoki guda ɗaya a ƙarƙashin wani tsarin. Wannan tushe ne ya ba da damar kunna Sapling da kowane sabuntawa da ya biyo baya cikin tsari mai kyau.

![Before and after Overwinter: before, no standard upgrade path and no replay protection. After, a network upgrade mechanism with two-way replay protection and safe future upgrades](/content-images/overwinter-before-after-acf4f5d283.webp)

### Tsarin sabuntawa

Overwinter ya gabatar da Tsarin Sabunta Dokokin Zcash, wanda aka fayyace a cikin [ZIP 200](https://zips.z.cash/zip-0200). Yanzu kowane sabuntawa yana bayyana abubuwa biyu: ID na reshen yarjejeniyar nodes da ke nuna tsarin dokokin da ake amfani da shi, da tsayin kunnawa, wato tubalin bayanai da sabbin dokokin za su fara aiki. Wannan yana bai wa duk masu gudanar da manhajar Zcash isasshen lokaci mai haske don sabuntawa kafin sauyin.

An kunna Overwinter da kansa a mainnet a tubalin bayanai na 347,500.

[ZIP 201](https://zips.z.cash/zip-0201) yana tsara yadda nodes za su yi hulɗa da juna a lokacin sabuntawa. Kafin kunnawa, nodes suna fifita haɗuwa da peers masu amfani da siga iri ɗaya. A lokacin kunnawa, node yana katse haɗin peers da ke wani reshen yarjejeniyar nodes, don haka network ɗin ya rabu bisa sababbin dokoki cikin tsari maimakon rikicewa.

### Kariyar sake aikawa

Sake aikawa yana faruwa ne idan wani ya ɗauki mu'amalar kudi da ta dace a chain ɗaya ya sake watsar da ita a wani. Overwinter ya toshe wannan hanya da sabon tsarin tabbacin dijital, wanda aka fayyace a cikin [ZIP 143](https://zips.z.cash/zip-0143). Idan wallet ta sanya hannu kan mu'amalar kudi, tabbacin dijital ɗin yanzu yana ƙunshe da ID na reshen yarjejeniyar nodes na chain ɗin da ake amfani da shi. Mu'amalar kudi da aka sa wa hannu don reshe guda ba ta da inganci a wani reshe, ta kowace hanya. Wannan shi ne ma'anar kariyar sake aikawa ta ɓangarori biyu.

Wannan yana aiki tare da sabon tsarin mu'amalar kudi na siga ta 3 daga [ZIP 202](https://zips.z.cash/zip-0202), wanda a wasu lokuta ake kira tsarin Overwintered. Yana ƙara alamar fOverwintered da ID na rukunin siga waɗanda ke bayyana a sarari tsarin dokokin yarjejeniyar nodes da mu'amalar kudi ta ƙunsa. A matsayin ƙarin fa'ida, sabon tsarin tabbacin dijital ya kuma inganta saurin tantance mu'amalolin kudi na bayyane ga jama'a.

![How replay protection works: a wallet signs a transaction that commits to the current consensus branch id, so the transaction cannot be replayed on any other branch](/content-images/overwinter-replay-flow-754ec8578a.webp)

### Ƙarewar mu'amalar kudi

[ZIP 203](https://zips.z.cash/zip-0203) ya ƙara ƙarewar mu'amalar kudi. Yanzu mu'amalar kudi na iya saita tsayin tubalin bayanai da za ta ƙare. Idan ba a haƙa ta ba kafin wannan tsayi, nodes za su cire ta daga mempool, wurin jiran mu'amalolin kudi da ba a tabbatar ba. Kafin wannan, mu'amalar kudi na iya zama ba a tabbatar da ita ba na dogon lokaci. Ƙarewar tana nufin mu'amalar kudi da ta makale za ta share da kanta daga baya, wanda ke rage rashin tabbas a gare ku kuma yana hana mempool cika da tsoffin mu'amalolin kudi da ba a haƙa ba.

### Matsayinsa a cikin jerin sabuntawa

Overwinter ita ce sabunta dokokin Zcash (network upgrade) ta farko ga cibiyar sadarwar Zcash bayan ƙaddamar da babban net a Oktoba 2016, kuma aka fitar da ita da gangan kafin Sapling. Aikin ta shi ne samar da kayan aikin more rayuwa, ba ƙarin fasaloli ba. Ta hanyar shigar da tsarin sabuntawa da na kariya daga sake kunna mu'amalar kudi tun farko, ta samar wa duk sabuntawa na gaba (Sapling, Blossom, Heartwood, Canopy, NU5, da waɗanda za su biyo baya) hanya mai aminci ta kunna.

![Timeline from the October 2016 Sprout launch, through the 2016 to 2018 stretch with no upgrade framework, to Overwinter in June 2018](/content-images/overwinter-timeline-689d9bcf20.webp)

## Kwatanci

Overwinter yana aiki kamar sauya jadawalin jirgin ƙasa zuwa wani sabon jadawali. Kowa yana sanin ranar sauyin tun da wuri (tsayin kunnawa) da kuma sunan sabon jadawalin (ID na reshen yarjejeniyar nodes).

Ana buga wa kowace tikiti hatimin jadawalin da aka saya dominsa. Tikitin tsohon jadawali ba ya aiki a sabon, kuma tikitin sabon jadawali ba ya aiki a tsohon (kariyar sake aikawa ta ɓangarori biyu). Kowace tikiti kuma tana da ranar ƙarshe da take aiki, don kada tikitin da ba a yi amfani da shi ba ya daɗe har abada (ƙarewar mu'amalar kudi).

## Kuskuren fahimta da aka saba yi

- **Tunanin cewa Overwinter ya ƙara Sapling ko adireshoshin masu kariya ta sirri.** Bai ƙara wani fasalin kariyar sirri ba. Sapling ya zo bayan watanni huɗu a samansa.
- **Tunanin cewa kariyar sake aikawa tana aiki ta hanya ɗaya kawai.** Tabbacin dijital yana ƙunshe da ID na reshen yarjejeniyar nodes na yanzu, don haka ba ya aiki a kowane reshe daban, ta kowace hanya.
- **Daukar 25 ga Yuni da 26 ga Yuni a matsayin ranaku biyu na abubuwa daban-daban.** An kunna shi da ƙarfe 01:37 UTC a ranar 26 ga Yuni, 2018, wato 25 ga Yuni ne bisa agogon yankunan lokaci da dama na Yamma.
- **Sa ran mu'amalar kudi da ta makale za ta jira a mempool har abada.** Bayan tsayin tubalin bayanan ƙarewarta, nodes suna cire ta.
- **Tunanin cewa kuna buƙatar yin wani abu game da Overwinter a yau.** Kowace wallet da node na Zcash na yanzu sun riga sun bi dokokinta.

## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Network upgrade (NU) | Sauyin dokokin yarjejeniyar nodes na Zcash da aka tsara tare, wanda ake kunnawa a tsayin tubalin bayanai da aka ƙayyade |
| Consensus branch id | Gajeren ganewa da ke nuna tsarin dokokin yarjejeniyar nodes na yanzu |
| Activation height | Tubalin bayanai da sabbin dokokin sabunta dokokin network za su fara aiki |
| Replay protection | Doka da ke hana sake amfani da mu'amalar kudi da ta dace a chain ɗaya a wani chain |
| Mempool | Pool na mu'amalolin kudi da aka watsa amma ba a haƙa su a cikin tubalin bayanai ba tukuna |
| Transaction expiry | Tsayin tubalin bayanai na ƙarewa; bayan wannan, ana cire mu'amalar kudi da ba a haƙa ba |

## Tambayoyi da amsoshi

Shin Overwinter ya canza ZEC ko sirrin kudina? A'a. Overwinter bai ƙara wani sabon fasali ba kuma bai taɓa mu'amalolin kudi masu kariya ta sirri ba. Ya shirya abubuwan da ake buƙata don sabuntawa na gaba su kasance cikin aminci. Ba a shafi kuɗaɗenku ko sirrin kudinku ba.

Shin Overwinter ya ƙara Sapling ko adireshoshin masu kariya ta sirri? A'a. Overwinter bai ƙara wani fasalin kariyar sirri ba. Ya share fagen kunna Sapling cikin aminci daga baya.

Menene ID na reshen yarjejeniyar nodes? Gajeren suna ne da ke nuna tsarin dokokin da ake amfani da shi. Ana haɗa shi da mu'amalolin kudi lokacin sanya hannu, kuma wannan ne ke ba Zcash kariyarsa daga sake aikawa.

Me ya sa wasu majiyoyi ke cewa 25 ga Yuni, wasu kuma 26 ga Yuni? An kunna Overwinter da ƙarfe 01:37 UTC a ranar 26 ga Yuni, 2018. Wannan bayan tsakar dare ne kaɗan bisa UTC, don haka agogon yankunan lokaci da dama na Yamma har yanzu yana nuna 25 ga Yuni. Tubalin bayanai ɗaya ne, kuma lokaci ɗaya ne.

Me amfanin ƙarewar mu'amalar kudi? Tana nufin mu'amalar kudi da ba a taɓa haƙawa ba ba za ta daɗe har abada ba. Bayan tsayin tubalin bayanan ƙarewarta, nodes suna cire ta, don kada ku ci gaba da hasashen abin da ya faru da biyan kudin da ya makale.

Shin ina buƙatar yin wani abu? A'a. An kunna Overwinter a 2018. Kowace wallet ko node na Zcash na yanzu sun riga sun bi waɗannan dokoki.

## Gwada fahimtarka

Overwinter bai ƙara wani sabon fasalin kariyar sirri ba. To, me ya sa ake ɗaukarsa a matsayin ɗaya daga cikin sabuntawa mafi muhimmanci a tarihin Zcash?

<details>
<summary>Amsa</summary>

Domin ya gina kayan aikin da duk sabuntawa na gaba suka dogara da su. Overwinter ya gabatar da Tsarin Sabunta Dokokin Zcash da kariyar sake aikawa ta ɓangarori biyu, wanda ya ba Zcash daidaitacciyar hanya mai aminci ta sauya dokokin yarjejeniyar nodes. Ba tare da wannan tushe ba, da ba a iya kunna Sapling da sabuntawa na gaba cikin tsari mai kyau ba.
</details>

### Majiyoyi

[ZIP 200: Tsarin Sabunta Dokokin Zcash](https://zips.z.cash/zip-0200)

[ZIP 201: Sarrafa peers na network don Overwinter](https://zips.z.cash/zip-0201)

[ZIP 202: Tsarin mu'amalar kudi na siga ta 3 don Overwinter](https://zips.z.cash/zip-0202)

[ZIP 203: Ƙarewar mu'amalar kudi](https://zips.z.cash/zip-0203)

[ZIP 143: Tabbatar da sa hannun mu'amalar kudi don Overwinter](https://zips.z.cash/zip-0143)

[Overwinter Sabunta dokokin Zcash](https://z.cash/upgrade/overwinter/)

### Duba kuma

[Zcash Sabuntawar dokokin Zcash](../start-here/network-upgrades)

[Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)

[Full Nodes](../zcash-tech/full-nodes)

[NU6.1](../zcash-tech/nu6-1)

[Electric Coin Company](../zcash-organizations/electric-coin-company)

[Menene ZEC da Zcash](../start-here/what-is-zec-and-zcash)

## Shafuka masu alaƙa

- [Sprout](/zcash-tech/sprout): ƙaddamarwar asali da Overwinter ya ginu a kai.
- [Sapling](/zcash-tech/sapling): sabuntawa na farko da ya yi amfani da hanyar da Overwinter ya buɗe.
- [Zcash Sabuntawar dokokin Zcash](/start-here/network-upgrades): cikakken jerin sabuntawa bisa tsarinsu.
- [Mu'amalolin kudi](/using-zcash/transactions): yadda mu'amalolin kudi na Zcash ke aiki ga masu amfani.
- [Full Nodes](/zcash-tech/full-nodes): manhajar da ke aiwatar da dokokin sabuntawa.

---

Jerin: [Fihirisar sabuntawar dokokin Zcash](../start-here/network-upgrades) · Na baya: [Sprout](../zcash-tech/sprout) · Na gaba: [Sapling](../zcash-tech/sapling)
