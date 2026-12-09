<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU5

An fara amfani da NU5 a babbar hanyar sadarwar Zcash a tubalin bayanai na 1,687,104 (31 ga Mayu, 2022 UTC).

> **Tarihin yadda abin ya kasance.** Wannan shafi yana bayyana NU5 yadda yake lokacin da aka kunna shi a ranar Mayu 31, 2022. Sabunta dokokin Zcash [network upgrade] na baya na iya sauya waɗannan dokoki. Don ganin halin da ake ciki yanzu, duba [Network Upgrades](/start-here/network-upgrades).

NU5 (Sabunta dokokin Zcash 5) ita ce ta shida Zcash [sabunta dokokin Zcash](../start-here/network-upgrades), wadda aka aiwatar da ita ta [ZIP 252](https://zips.z.cash/zip-0252). Babbar sabuntawa ce ta fannin sirrin rubutun lambobi. Ta gabatar da ƙa'idar biyan kudi ta Orchard Mai kariya ta sirri, wadda aka gina bisa tsarin proof na Halo 2, tare da adireshoshin karbar kudi masu haɗaka da sabon tsarin mu'amalar kudi na sigar 5. An fitar da NU5 a cikin sakin v5.0.0 na Electric Coin Company's zcashd. Tun daga lokacin an daina amfani da zcashd; duba [Full Nodes](/zcash-tech/full-nodes).

## A taƙaice

| | |
|---|---|
| **An kunna** | Tubalin bayanai na mainnet 1,687,104, Mayu 31, 2022 (UTC) |
| **Wata suna** | Sabunta Dokoki ta 5, sabunta dokokin Zcash ta shida ta Zcash |
| **Wanda ya tura ta** | [ZIP 252](https://zips.z.cash/zip-0252), an fitar da ita a cikin zcashd 5.0.0 |
| **ID na reshen yarjejeniyar nodes** | c2d6d0b4 |
| **Manyan sauye-sauye** | Pool mai kariya ta sirri na Orchard bisa Halo 2 ([ZIP 224](https://zips.z.cash/zip-0224)), Unified Addresses ([ZIP 316](https://zips.z.cash/zip-0316)), mu'amaloli na sigar 5 ([ZIP 225](https://zips.z.cash/zip-0225)) |
| **Taron kafa amintattun ma'aunai** | Babu ga Orchard |
| **Tun daga Ironwood** | Orchard ana iya fitar da kuɗi daga cikinsa kawai (NU6.3, Yuli 28, 2026) |

## Dalilin muhimmancinta

Amincin pool mai kariya ta sirri ya danganta da yadda aka kafa shi. Pool guda biyu na farko masu kariya ta sirri na Zcash, wato Sprout da Sapling, kowannensu ya buƙaci taron kafa amintattun ma'aunai na lokaci ɗaya don samar da sigoginsa na sirri. Idan aka taɓa riƙe waɗannan sigogi maimakon a lalata su, wani zai iya ƙirƙirar ZEC na bogi ba tare da kowa ya sani ba. Pool mai kariya ta sirri na NU5 Orchard yana kawar da wannan damuwa ta amfani da tsarin tabbatar da Halo 2, wanda ba ya buƙatar irin wannan taro.

## Taron kafa amintattun ma'aunai

[Orchard](../zcash-tech/orchard) shi ne tsarin kariya ta sirri da NU5 ya ƙaddamar, wanda aka bayyana a cikin [ZIP 224](https://zips.z.cash/zip-0224). An gina shi bisa tsarin tabbatar da Halo 2, wanda ke amfani da wata dabara mai suna PLONKish arithmetization a kan jerin lanƙwasan Pallas da Vesta. Amfaninsa a aikace a bayyane yake: Halo 2 ba ya buƙatar taron kafa amintattun ma'aunai ko structured reference string, don haka babu sigar sirri da za a iya amfani da ita ta hanyar da ba ta dace ba.

Dukansu Sprout da Sapling sun dogara da taron kafa amintattun ma'aunai. Wasu mutane sun gudanar da biki don samar da sigogin kowane pool, kuma kowa ya dogara da cewa aƙalla mutum ɗaya daga cikinsu ya lalata sashensa na sirri. Orchard ya kawar da wannan zato. Tsofaffin pools suna nan har bayan NU5, saboda haka tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da kuke riƙe a cikin pool na Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Sauye-sauyen da NU5 ta kawo

NU5 ta haɗa sauye-sauye da dama ga yarjejeniyar nodes, waɗanda aka kunna gaba ɗaya a tubalin bayanai na 1,687,104.

1. Ta ƙara pool mai kariya ta sirri na Orchard (ZIP 224), wato tsarin da aka gina bisa Halo 2 wanda aka bayyana a sama.
2. Ta ƙara tsarin mu'amalar kudi na sigar 5 (ZIP 225), wani sabon tsari mai sassa dabam-dabam don bayanan bayyane ga jama'a, na Sapling, da sabbin bayanan Orchard. An cire filayen Sprout, kuma tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa.
3. Ta ƙaddamar da Unified Addresses da unified viewing keys (ZIP 316), waɗanda aka yi bayani a sashe na gaba.
4. Ta amince da rashin sauya ID na mu'amalar kudi (ZIP 244), sabuwar hanyar ƙididdige ID na mu'amalar kudi wadda ke ware abin da mu'amalar kudi ke yi daga proofs da tabbacin dijital da ke ba ta izini.
5. Ta amince da ingantattun tsarin rubuta maki na Jubjub (ZIP 216) don cire tsarin rubuta maki marasa inganci da kuma ƙarfafa dokokin tantance ingancin mu'amalar kudi.
6. Ta ba da damar isar da mu'amaloli na sigar 5 ta hanyar network na tsara-da-tsara (ZIP 239).

NU5 ta kuma sabunta wasu ZIPs da dama da suka wanzu (32, 203, 209, 212, 213, 221, da 401) domin su yi la'akari da sabon pool na Orchard.

## Unified Addresses

Kafin NU5, kowane pool yana da nasa nau'in adireshin karbar kudi, kuma mai aikawa dole ne ya san irin wanda kuke so. Unified Addresses, waɗanda aka bayyana a cikin [ZIP 316](https://zips.z.cash/zip-0316), sun sauya wannan. Unified Address guda ɗaya na iya haɗa adireshoshin karbar kudi na fiye da pool ɗaya, don haka wallet ɗin mai aikawa kawai zai zaɓi wanda ya fi dacewa daga cikin waɗanda yake tallafawa.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Unified viewing keys suna aiki haka nan wajen kallo. Suna ba da damar kallo kawai a duk pools ɗin da adireshin karbar kudi ya ƙunsa. Don ƙarin bayani, duba shafin [Viewing Keys](../zcash-tech/viewing-keys).

## Matsayin NU5

NU5 ta biyo bayan tsofaffin sabuntawar Zcash: Overwinter, Sapling, Blossom, Heartwood, da Canopy. An kunna ta a mainnet a ranar Mayu 31, 2022. An zaɓi jerin lanƙwasan Orchard saboda yana tallafawa recursion, wanda shi ne ginshiƙin aikin ƙara ƙarfin sarrafa mu'amaloli na gaba. NU5 ita ce wadda ta gabaci jerin sabuntawar NU6 da NU6.x kai tsaye; an gina waɗannan bisa pool na Orchard sannan aka yi gyare-gyare a kansa daga baya.

## Bayani na Asali

Matsalar kafa amintattun ma'aunai: Sprout (2016) da Sapling (2018) kowannensu ya buƙaci taro na lokaci ɗaya don samar da sigogi na sirri, kuma tsaro ya dogara da aƙalla mahalarta ɗaya ya lalata nasa gutsuren. Da a ce kowane mahalarta ya ɓoye wani kwafi, da an iya ƙirƙirar ZEC na bogi. Orchard ya kawar da wannan zato gaba ɗaya: Halo 2 ba ya amfani da taron kafa amintattun ma'aunai ko structured reference string, don haka babu wani sirri da za a iya amfani da shi ta hanyar da ba ta dace ba.

NU5 ta haɗa sauye-sauye da dama ga yarjejeniyar nodes, waɗanda aka kunna gaba ɗaya: pool na Orchard (ZIP 224), tsarin mu'amalar kudi na sigar 5 (ZIP 225), Unified Addresses (ZIP 316), rashin sauya ID na mu'amalar kudi (ZIP 244), ingantattun tsarin rubuta maki na Jubjub (ZIP 216), da isar da mu'amaloli na v5 ta hanyar tsara-da-tsara (ZIP 239). Ta kuma sabunta ZIPs 32, 203, 209, 212, 213, 221, da 401 don yin la'akari da sabon pool ɗin.

## Misalin kwatanci

Tsofaffin pools suna kama da akwatunan ajiya waɗanda aka samar da lambobin buɗe su a wani taro na rukuni na lokaci ɗaya — kuna dogara da cewa kowane mahalarta ya yaga kwafinsa. Orchard kuwa kamar akwati ne wanda makullinsa ke sake tabbatar da ingancinsa duk lokacin da aka yi amfani da shi: babu taro, babu babban sirri, babu abin da za a iya ajiyewa. Unified Addresses kamar katin kasuwanci ne da ke lissafa dukkan ƙofofin shiga — waɗanda suke bayyane ga jama'a, Sapling, da Orchard — sannan baƙo ya zaɓi ƙofar da zai iya buɗewa da gaske.

## Cikakken Bayani

Halo 2 yana amfani da PLONKish arithmetization a kan jerin lanƙwasan Pallas da Vesta — lanƙwasan biyu masu dacewa da pairing waɗanda ke taimaka wa juna, kuma wannan ne ke ba da damar recursion: proofs da ke tantance wasu proofs. Wannan recursion ita ce tushen aikin ƙara ƙarfin sarrafa mu'amaloli na baya da Zcash ke ginawa. Tsarin mu'amalar kudi na v5 ya ware sassan bayyane ga jama'a, na Sapling, da na Orchard, tare da cire filayen Sprout; tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa. ZIP 244 yana sake ƙididdige ID na mu'amalar kudi daga abin da mu'amalar kudi ke yi, ba daga proofs da tabbacin dijital da ke ba ta izini ba, don kawar da hanyoyin da za a iya amfani da su wajen sauya ta.

## Kurakurai da Aka Fi Yi

- **Zaton cewa NU5 ta cire buƙatar kafa amintattun ma'aunai daga kowane pool.** Orchard kaɗai ne ba ya buƙatar taro; sigogin Sapling har yanzu suna nan, don haka tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da aka riƙe a cikin Orchard.
- **Zaton cewa tsofaffin adireshoshin karɓar kuɗi ko wallets sun daina aiki.** NU5 ta ƙara zaɓuɓɓuka; nau'ikan adireshoshin karɓar kuɗi na kowane pool da tsarin mu'amalar kudi na v4 sun ci gaba da aiki.
- **Rikita Orchard da Halo 2.** Orchard shi ne tsarin/pool mai kariya ta sirri; Halo 2 kuwa shi ne tsarin tabbatarwa da yake amfani da shi.
- **Ɗaukar Unified Addresses a matsayin nau'in adireshin karɓar kuɗi kaɗai.** Ƙarin tsari ne da za ku iya amfani da shi idan wallet ɗinku yana tallafa masa.
- **Yarda da ra'ayin cewa NU5 ta sauya yadda ake fitar da kuɗi ko sirrin kudi da ake da shi.** Ta ƙara pool da tsare-tsare; ba a taɓa ZEC da sirrin kudi nata ba.


## Abin da ya faru da Orchard daga baya

Orchard ta yi aiki na tsawon shekaru huɗu kafin a gano wata matsala. A ƙarshen Mayu 2026, mai bincike Taylor Hornby ya gano kuskuren soundness a cikin circuit na Orchard: wani ƙa'ida da aka bari a cikin gadget guda ɗaya (CVE-2026-54496), wanda ya kasance tun daga NU5. Babu wata shaida da ke nuna cewa an taɓa amfani da shi wajen kai hari.

1. **Yuni 2, 2026:** Wani soft fork na gaggawa ya dakatar da mu'amaloli na Orchard.
2. **Yuni 3, 2026:** [NU6.2](/zcash-tech/nu6-2) ta gyara circuit ɗin kuma ta sake kunna Orchard.
3. **Yuli 28, 2026:** [Ironwood (NU6.3)](/zcash-tech/ironwood) ta ƙara sabon pool mai kariya ta sirri. An sauya Orchard ya zama wanda ake iya fitar da kuɗi daga cikinsa kawai: ana iya fitar da ƙimarsa, amma ba za a iya shigar da sabon ƙima cikinsa ba.

Unified Addresses suna ci gaba da aiki, domin Ironwood yana amfani da tsarin adireshoshin karɓar kuɗi iri ɗaya da Orchard. Shafin [Halo](/zcash-tech/halo) ya yi bayani dalla-dalla kan wannan matsala.

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Sabunta dokokin Zcash (NU) | Sauyi da aka tsara tare ga dokokin yarjejeniyar nodes na Zcash, wanda ake kunnawa a takamaiman tsayin tubalin bayanai |
| Orchard | Pool mai kariya ta sirri wanda NU5 ta ƙaddamar, kuma aka gina bisa tsarin tabbatar da Halo 2 |
| Halo 2 | Tsarin tabbatarwa da ke bayan Orchard wanda ba ya buƙatar taron kafa amintattun ma'aunai |
| Taron kafa amintattun ma'aunai | Taro na lokaci ɗaya da ke samar da sigogin sirri na pool, waɗanda dole ne a amince cewa za a lalata su |
| Unified Address | Adireshin karɓar kuɗi guda ɗaya da zai iya haɗa adireshoshin karɓar kuɗi na fiye da pool ɗaya (ZIP 316) |
| ID na reshen yarjejeniyar nodes | Lambar tantancewa da ke nuna wane tsari na dokoki ne mu'amalar kudi ke bi |

## Tambayoyin da Aka Fi Yi

<FaqItem q="Shin NU5 tana sauya ZEC ɗina ko sirrin kudina?">

A'a. NU5 ta ƙara sabon pool mai kariya ta sirri da sabon tsarin adireshin karɓar kuɗi. Ba a shafi ZEC ɗinku na yanzu ba, kuma ba a rage sirrin kudinku ba. A wancan lokacin, matsar da kuɗi zuwa Orchard ya ba ku pool wanda ba ya buƙatar taron kafa amintattun ma'aunai. Tun daga Ironwood (NU6.3), Orchard ba ta ƙara karɓar sabon ƙima, don haka sabbin kuɗaɗen da ake son karewa ta sirri suna shiga pool na Ironwood.

</FaqItem>

<FaqItem q="Menene Orchard?">

Orchard shi ne tsarin kariya ta sirri na Zcash wanda NU5 ta ƙaddamar. Yana aiki bisa tsarin tabbatar da Halo 2, don haka ba ya buƙatar taron kafa amintattun ma'aunai.

</FaqItem>

<FaqItem q="Shin dole ne in yi wani abu?">

A'a. Wallet mai tallafi zai kula da NU5 a madadinku. Kuna iya ci gaba da amfani da tsofaffin adireshoshin karɓar kuɗi, kuma za ku iya fara amfani da unified Addresses idan wallet ɗinku ya samar da su.

</FaqItem>

<FaqItem q="Menene Unified Address?">

Adireshin karɓar kuɗi guda ɗaya da zai iya haɗa adireshoshin karɓar kuɗi na fiye da pool ɗaya. Wallet ɗin mai aikawa zai zaɓi pool ɗin da yake tallafawa, don haka ba sai kun ba da adireshin karɓar kuɗi dabam ga kowane nau'i ba.

</FaqItem>

<FaqItem q="Shin NU5 tana cire buƙatar kafa amintattun ma'aunai daga tsofaffin kuɗina?">

Ba ta sauya abin da ya riga ya faru ba. Orchard ba ya buƙatar taron kafa amintattun ma'aunai, amma tsoffin sigogin pool na Sapling har yanzu suna nan bayan NU5. Tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da aka riƙe a cikin pool na Orchard.

</FaqItem>

<FaqItem q="Shin tsohon tsarin mu'amalar kudi ya daina aiki?">

Ba a lokacin ba. NU5 ta ƙara tsarin sigar 5, kuma tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa. NU7 ta sa mu'amaloli na sigar 4 suka zama marasa inganci lokacin da aka kunna ta a ranar Nuwamba 6, 2026 ([ZIP 259](https://zips.z.cash/zip-0259), wanda ke tura ZIP 2003).

</FaqItem>

## Gwada Fahimtarku

**Sprout da Sapling dukansu sun buƙaci taron kafa amintattun ma'aunai. Wane sauyi ne pool na Orchard na NU5 ya kawo game da wannan, kuma me ya sa yake da muhimmanci?**

An gina Orchard bisa tsarin tabbatar da Halo 2, wanda ba ya buƙatar taron kafa amintattun ma'aunai ko structured reference string. Hakan ya kawar da haɗarin amfani da ragowar sigogi na sirri don ƙirƙirar ZEC na bogi. Wannan tabbaci ya shafi kuɗin da aka riƙe a cikin pool na Orchard. Tsofaffin sigogin Sapling har yanzu suna nan bayan NU5.

## Albarkatu

- [ZIP 252: Tura NU5 Network Upgrade](https://zips.z.cash/zip-0252)
- [ZIP 224: Tsarin Kariyar Sirri na Orchard](https://zips.z.cash/zip-0224)
- [ZIP 225: Tsarin Mu'amalar Kudi na Sigar 5](https://zips.z.cash/zip-0225)
- [ZIP 316: Unified Addresses da Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [Network Upgrade 5](https://z.cash/upgrade/nu5/)
- [Electric Coin Company: Sakin zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

## Duba Kuma

- [Zcash Network Upgrades](../start-here/network-upgrades)
- [Shielded Pools](../using-zcash/shielded-pools)
- [Halo](../zcash-tech/halo)
- [zk-SNARKs](../zcash-tech/zk-snarks)
- [Viewing Keys](../zcash-tech/viewing-keys)
- [NU6.1](../zcash-tech/nu6-1)

## Shafuka Masu Alaƙa

- [Orchard](./Orchard.md) — yadda tsarin kariya ta sirri da aka ƙaddamar a NU5 yake aiki
- [Halo](./Halo.md) — tsarin tabbatarwa da ke bayan Orchard, wanda ba ya buƙatar kafa amintattun ma'aunai
- [Unified Addresses](./Unified_Addresses.md) — cikakken bayani kan tsarin adireshoshin karɓar kuɗi na ZIP 316
- [Sapling](./Sapling.md) — pool ɗin kariya ta sirri na baya, wanda har yanzu yake dogara da taron kafa shi
- [NU6](./NU6.md) — sabuntawa ta gaba, wadda aka gina bisa pool na Orchard
- [zk_SNARKS](./zk_SNARKS.md) — fasahar zero-knowledge da ke ƙarƙashin tsarin

---

Jeri: [Network Upgrades index](../start-here/network-upgrades) · Na baya: [Canopy](../zcash-tech/canopy) · Na gaba: [NU6](../zcash-tech/nu6)
