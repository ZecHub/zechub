<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU5.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# NU5

> NU5 ya fara aiki a mainnet na Zcash a tubalin bayanai na 1,687,104 (31 ga Mayu, 2022 UTC).

Abin da za ku koya: yadda NU5 ya samar wa Zcash da sabon pool mai kariya ta sirri wanda ba ya buƙatar taron kafa amintattun ma'aunai, tare da nau'in adireshin karbar kudi guda ɗaya da ke aiki a duk pools.

NU5 (Sabunta Dokokin Zcash ta 5) ita ce sabunta Zcash [sabunta dokokin Zcash](../start-here/network-upgrades) ta shida, wadda aka aiwatar ta hanyar [ZIP 252](https://zips.z.cash/zip-0252). Babbar sabuntawa ce ta tsarin ɓoye bayanan sirri. Ta ƙaddamar da tsarin biyan kuɗi mai kariya ta sirri na Orchard, wanda aka gina bisa tsarin tabbatarwa na Halo 2, tare da Unified Addresses da sabon tsarin mu'amalar kudi na sigar 5. An fitar da NU5 a cikin sakin v5.0.0 na Electric Coin Company's zcashd.

Dalilin da ya sa wannan yake da muhimmanci. Pool mai kariya ta sirri yana da aminci gwargwadon amincin tsarin kafa shi. Pools biyu na farko masu kariya ta sirri na Zcash, wato Sprout da Sapling, kowannensu ya buƙaci taron kafa amintattun ma'aunai na lokaci ɗaya domin samar da sigogin sirrinsa. Idan an taɓa ajiye waɗannan sigogi maimakon a lalata su, wani zai iya ƙirƙirar ZEC na bogi ba tare da kowa ya sani ba. Pool na Orchard na NU5 ya kawar da wannan damuwa ta hanyar amfani da tsarin tabbatarwa na Halo 2, wanda ba ya buƙatar irin wannan taro.

## Taron kafa amintattun ma'aunai

[Orchard](../zcash-tech/orchard) shi ne tsarin kariya ta sirri da NU5 ya gabatar, wanda aka ayyana a cikin [ZIP 224](https://zips.z.cash/zip-0224). An gina shi bisa tsarin tabbatarwa na Halo 2, wanda ke amfani da wata dabara mai suna PLONKish arithmetization a kan jerin lanƙwasai Pallas da Vesta. Amfaninsa a aikace a bayyane yake: Halo 2 ba ya buƙatar taron kafa amintattun ma'aunai ko structured reference string, don haka babu wani sigar sirri da za a iya amfani da shi ta hanyar da ba ta dace ba.

Dukansu Sprout da Sapling sun dogara da taron kafa amintattun ma'aunai. Wasu mutane sun gudanar da biki domin gina sigogin kowane pool, kuma kowa ya amince cewa aƙalla ɗaya daga cikinsu ya lalata nasa ɓangaren sirrin. Orchard ya kawar da wannan zato. Tsofaffin pools ɗin suna nan bayan NU5, don haka tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da kuke riƙe a cikin pool na Orchard.

![Before NU5, Sprout and Sapling needed a trusted setup ceremony. After NU5, the Orchard pool uses the Halo 2 system and needs no trusted setup](/content-images/nu5-trusted-setup-5447dbe3f2.webp)

## Abubuwan da NU5 ta sauya

NU5 ta haɗa sauye-sauye da dama ga yarjejeniyar nodes, kuma an kunna su gaba ɗaya a tubalin bayanai na 1,687,104.

1. Ta ƙara pool na Orchard mai kariya ta sirri (ZIP 224), wato tsarin da ya dogara da Halo 2 da aka bayyana a sama.
2. Ta ƙara tsarin mu'amalar kudi na sigar 5 (ZIP 225), tsari da aka sake fasalinsa tare da sassa dabam-dabam don bayyane ga jama'a, Sapling, da sabbin bayanan Orchard. An cire filayen Sprout, kuma tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa.
3. Ta gabatar da Unified Addresses da unified viewing keys (ZIP 316), waɗanda aka yi bayani a sashe na gaba.
4. Ta amince da tsarin hana sauya transaction identifier (ZIP 244), sabuwar hanyar ƙididdige ID na mu'amalar kudi da ke ware abin da mu'amalar ke yi daga proofs da sa hannun da ke ba ta izini.
5. Ta amince da ingantattun siffofin rubuta maki na Jubjub (ZIP 216) domin cire siffofin da ba na yau da kullum ba da kuma tsaurara ƙa'idojin abin da ake ɗauka a matsayin mu'amalar kudi mai inganci.
6. Ta ba da damar isar da mu'amalolin kudi na sigar 5 ta hanyar sadarwar tsara-da-tsara (ZIP 239).

NU5 ta kuma sabunta wasu ZIPs da suka wanzu (32, 203, 209, 212, 213, 221, da 401) domin su yi la'akari da sabon pool na Orchard.

## Unified Addresses

Kafin NU5, kowane pool yana da nasa nau'in adireshin karbar kudi, kuma mai aikawa sai ya san irin wanda kuke so. Unified Addresses, waɗanda aka ayyana a cikin [ZIP 316](https://zips.z.cash/zip-0316), sun sauya wannan. Unified Address guda ɗaya na iya haɗa masu karɓar kuɗi na pools fiye da ɗaya, don haka wallet ɗin mai aikawa kawai yana zaɓar wanda ya fi dacewa a cikin waɗanda yake tallafawa.

![A unified address bundles receivers for several pools: a transparent receiver, a Sapling receiver, and a new Orchard receiver](/content-images/nu5-unified-address-6e2c84f66e.webp)

Unified viewing keys suna aiki haka nan wajen duba bayanai. Suna ba da damar duba bayanai kawai a duk pools ɗin da adireshin ya ƙunsa. Don ƙarin bayani, duba shafin [Viewing Keys](../zcash-tech/viewing-keys).

## Matsayin NU5

NU5 ta biyo bayan tsoffin sabuntawar Zcash: Overwinter, Sapling, Blossom, Heartwood, da Canopy. An kunna ta a mainnet a ranar 31 ga Mayu, 2022. An zaɓi jerin lanƙwasai na Orchard saboda yana tallafawa recursion, wanda shi ne ginshiƙin aikin ƙara ƙarfin sarrafawa na gaba. NU5 ita ce sabuntawa kai tsaye kafin jerin sabuntawar NU6 da NU6.x, waɗanda aka gina bisa pool na Orchard kuma daga baya aka yi masa gyara.

## A taƙaice

- An kunna NU5 a mainnet a tubalin bayanai na 1,687,104 (31 ga Mayu, 2022 UTC) — babbar sabuntawar tsarin ɓoye bayanan sirri ta Zcash tun bayan Sapling, wadda aka aiwatar ta hanyar ZIP 252.
- Ta ƙaddamar da pool mai kariya ta sirri na Orchard, pool na farko na Zcash da aka gina bisa Halo 2 — tsarin tabbatarwa wanda ba ya buƙatar taron kafa amintattun ma'aunai kwata-kwata.
- Ta fitar da Unified Addresses da unified viewing keys (ZIP 316): adireshi guda ɗaya da zai iya haɗa masu karɓar kuɗi na pools da dama.
- Ta sauya mu'amalolin kudi zuwa tsarin sigar 5 (ZIP 225) kuma ta hana sauya ID na mu'amalolin kudi (ZIP 244).
- Orchard tana aiki bisa jerin lanƙwasai Pallas/Vesta, wanda ke tallafawa recursive proofs — ginshiƙin aikin ƙara ƙarfin sarrafawa na gaba da jerin NU6.x.

## Babban bayani

Matsalar taron kafa amintattun ma'aunai: Sprout (2016) da Sapling (2018) kowannensu ya buƙaci taro na lokaci ɗaya domin samar da sigogin sirri, kuma tsaro ya dogara da aƙalla mahalarta ɗaya ya lalata nasa guntu. Da a ce duk mahalarta sun ɓoye kwafin nasu, da an iya ƙirƙirar ZEC na bogi. Orchard ta kawar da wannan zato gaba ɗaya: Halo 2 ba ya amfani da taron kafa amintattun ma'aunai ko structured reference string, don haka babu wani sirri da za a iya amfani da shi ta hanyar da ba ta dace ba.

NU5 ta haɗa sauye-sauye da dama ga yarjejeniyar nodes, waɗanda aka kunna gaba ɗaya: pool na Orchard (ZIP 224), tsarin mu'amalar kudi na sigar 5 (ZIP 225), Unified Addresses (ZIP 316), hana sauya ID na mu'amalar kudi (ZIP 244), ingantattun siffofin rubuta maki na Jubjub (ZIP 216), da isar da mu'amalolin kudi na v5 ta hanyar sadarwar tsara-da-tsara (ZIP 239). Ta kuma sabunta ZIPs 32, 203, 209, 212, 213, 221, da 401 domin su yi la'akari da sabon pool.

## Misalin kwatanci

Tsofaffin pools ɗin suna kama da akwatunan ajiyar kuɗi waɗanda aka ƙirƙiri lambar buɗe su a wani taron rukuni na lokaci ɗaya — kuna amincewa cewa kowane mahalarta ya yanke kwafinsa. Orchard kamar akwatin ajiya ne wanda makullinsa ke sake tabbatar da kansa duk lokacin da aka yi amfani da shi: babu taro, babu babban sirri, babu abin da za a iya ajiyewa. Unified Addresses kamar katin kasuwanci ne da ke lissafa kowace ƙofa — bayyane ga jama'a, Sapling, Orchard — kuma baƙo yana zaɓar ƙofar da zai iya buɗewa da gaske.

## Cikakken bayani

Halo 2 yana amfani da PLONKish arithmetization a kan jerin lanƙwasai Pallas da Vesta — lanƙwasai biyu masu dacewa da pairing waɗanda ke ƙarfafa juna, kuma wannan ne ke ba da damar recursion: proofs da ke tabbatar da wasu proofs. Wannan recursion shi ne tushen da aikin ƙara ƙarfin sarrafawa na baya-bayan nan na Zcash ya gina a kai. Tsarin mu'amalar kudi na v5 ya ware sassan bayyane ga jama'a, Sapling, da Orchard, kuma ya cire filayen Sprout; tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa. ZIP 244 yana sake ƙididdige ID na mu'amalar kudi bisa abin da mu'amalar ke yi, ba bisa proofs da sa hannun da ke ba ta izini ba, don haka ya kawar da hanyoyin da za a iya amfani da su wajen sauya ta.

## Kurakurai na yau da kullum

- **Zaton cewa NU5 ta cire buƙatar taron kafa amintattun ma'aunai ga kowane pool.** Orchard kaɗai ne ba ya buƙatar taron; sigogin Sapling har yanzu suna nan, don haka tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da ake riƙe a cikin Orchard.
- **Zaton cewa tsoffin adireshoshi ko wallets sun daina aiki.** NU5 ta ƙara zaɓuɓɓuka; nau'ikan adireshin karbar kudi na kowane pool da tsarin mu'amalar kudi na v4 sun ci gaba da aiki.
- **Rudani tsakanin Orchard da Halo 2.** Orchard shi ne tsarin/pool mai kariya ta sirri; Halo 2 kuwa shi ne tsarin tabbatarwa da yake amfani da shi.
- **Ɗaukar Unified Addresses a matsayin nau'in adireshi kaɗai.** Ƙarin tsari ne da za ku iya amfani da shi idan wallet ɗinku yana tallafa masa.
- **Zaton cewa NU5 ta sauya bayar da kuɗi ko sirrin kuɗin da ake da shi.** Ta ƙara pool da tsare-tsare; ba a taɓa tsarin ZEC da sirrinsa ba.


## Kamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| Network upgrade (NU) | Sauyin haɗin gwiwa ga ƙa'idojin yarjejeniyar nodes na Zcash, wanda ake kunnawa a tsayin tubalin bayanai da aka kayyade |
| Orchard | Pool mai kariya ta sirri da NU5 ta gabatar, wanda aka gina bisa tsarin tabbatarwa na Halo 2 |
| Halo 2 | Tsarin tabbatarwa da ke bayan Orchard, wanda ba ya buƙatar taron kafa amintattun ma'aunai |
| Trusted setup | Taron lokaci ɗaya da ke samar da sigogin sirrin pool, kuma dole ne a amince cewa za a lalata su |
| Unified Address | Adireshi guda ɗaya da zai iya haɗa masu karɓar kuɗi na pools fiye da ɗaya (ZIP 316) |
| Consensus branch id | Alamar da ke nuna jerin ƙa'idojin da mu'amalar kudi ta ƙunsa |

## Tambayoyin da ake yawan yi

Shin NU5 tana sauya ZEC ko sirrin kuɗina? A'a. NU5 ta ƙara sabon pool mai kariya ta sirri da sabon tsarin adireshin karbar kudi. Ba a shafi ZEC ɗinku na yanzu ba, kuma ba a rage sirrin kuɗinku ba. Matsar da kuɗi zuwa Orchard yana ba ku pool da ba ya buƙatar taron kafa amintattun ma'aunai.

Menene Orchard? Orchard shi ne tsarin kariya ta sirri na Zcash da aka gabatar ta hanyar NU5. Yana aiki bisa tsarin tabbatarwa na Halo 2, don haka ba ya buƙatar taron kafa amintattun ma'aunai.

Shin dole ne in yi wani abu? A'a. Wallet da ake tallafawa ne ke kula da NU5 a madadinku. Kuna iya ci gaba da amfani da tsofaffin adireshoshi, kuma kuna iya fara amfani da unified Addresses idan wallet ɗinku ya ba da su.

Menene Unified Address? Adireshi guda ɗaya da zai iya ƙunsar masu karɓar kuɗi na pools fiye da ɗaya. Wallet ɗin mai aikawa yana zaɓar pool ɗin da yake tallafawa, don haka ba sai kun bayar da adireshi daban ga kowane nau'i ba.

Shin NU5 tana cire taron kafa amintattun ma'aunai daga tsoffin kuɗina? Ba ta yin hakan a baya. Orchard ba ya buƙatar taron kafa amintattun ma'aunai, amma tsoffin sigogin pool na Sapling har yanzu suna nan bayan NU5. Tabbacin rashin buƙatar kafa ma'aunai ya shafi kuɗin da ake riƙe a cikin pool na Orchard.

Shin tsohon tsarin mu'amalar kudi ya daina aiki? A'a. NU5 ta ƙara tsarin sigar 5, kuma tsohon tsarin sigar 4 ya ci gaba da aiki bayan kunnawa.

## Gwada fahimtarku

Dukansu Sprout da Sapling sun buƙaci taron kafa amintattun ma'aunai. Wane sauyi ne pool na Orchard na NU5 ya kawo game da hakan, kuma me ya sa yake da muhimmanci?

<details>
<summary>Amsa</summary>

An gina Orchard bisa tsarin tabbatarwa na Halo 2, wanda ba ya buƙatar taron kafa amintattun ma'aunai ko structured reference string. Wannan yana kawar da haɗarin cewa za a iya amfani da ragowar sigogin sirri wajen ƙirƙirar ZEC na bogi. Wannan tabbaci ya shafi kuɗin da ake riƙe a cikin pool na Orchard. Tsoffin sigogin Sapling har yanzu suna nan bayan NU5.
</details>

### Albarkatu

[ZIP 252: Aiwatar da NU5 Sabunta Dokokin Zcash](https://zips.z.cash/zip-0252)

[ZIP 224: Tsarin Kariya Ta Sirri na Orchard](https://zips.z.cash/zip-0224)

[ZIP 225: Tsarin Mu'amalar Kudi na Sigar 5](https://zips.z.cash/zip-0225)

[ZIP 316: Unified Addresses da Unified Viewing Keys](https://zips.z.cash/zip-0316)

[Sabunta Dokokin Zcash ta 5](https://z.cash/upgrade/nu5/)

[Electric Coin Company: Sakin zcashd 5.0.0](https://electriccoin.co/blog/new-release-5-0-0/)

### Duba kuma

[Zcash Sabunta Dokokin Zcash](../start-here/network-upgrades)

[Pools Masu Kariya Ta Sirri](../using-zcash/shielded-pools)

[Halo](../zcash-tech/halo)

[zk-SNARKs](../zcash-tech/zk-snarks)

[Viewing Keys](../zcash-tech/viewing-keys)

[NU6.1](../zcash-tech/nu6-1)

---

## Shafuka masu alaƙa

- [Orchard](./Orchard.md) — yadda tsarin kariya ta sirri NU5 da aka gabatar ke aiki
- [Halo](./Halo.md) — tsarin tabbatarwa marar taron kafa amintattun ma'aunai da ke bayan Orchard
- [Unified Addresses](./Unified_Addresses.md) — cikakken bayani kan adireshin karbar kudi na ZIP 316
- [Sapling](./Sapling.md) — pool na baya mai kariya ta sirri, wanda har yanzu ke da alaƙa da taronsa
- [NU6](./NU6.md) — sabuntawa ta gaba, wadda aka gina bisa pool na Orchard
- [zk_SNARKS](./zk_SNARKS.md) — fasahar zero-knowledge da ke ƙasa da komai


Jeri: [Jerin Sabunta Dokokin Zcash](../start-here/network-upgrades) · Na baya: [Canopy](../zcash-tech/canopy) · Na gaba: [NU6](../zcash-tech/nu6)
