<a href="https://github.com/zechub/zechub/edit/main/site/Start_Here/Developer_Resources.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>


# Albarkatun Masu Habbaka Manhaja

Albarkatun da kuke buƙata don ginawa a kan Zcash, an tsara su bisa abin da kowannensu yake yi maimakon tara su wuri guda.

Tsarin fasahar ya sauya sosai a 2026. zcashd, wanda ya tafiyar da network a mafi yawan tarihinsa, ya kai ƙarshen wa'adin amfani a ranar 18 ga Yuli 2026, a tsayin tubalin bayanai 3417100; duk nodes da ba a gyara ba sun tsaya a wannan tsayin kuma ba za su sake farawa ba. Jagororin da aka rubuta don zcashd yanzu tarihi ne, ba wurin farawa ba, saboda haka an tsara wannan shafi bisa abin da ya maye gurbinsa.

## Tsarin fasahar a taƙaice

| Mataki | Abin da za a yi amfani da shi | A fara da |
|:--|:--|:--|
| Full node | Zebra ko Zakura | [Littafin Zebra](https://zebra.zfnd.org/), [zakura.com](https://zakura.com/) |
| Wallet na full node | Zallet, wanda yake cikin gwaji na beta | [Littafin Zallet](https://zcash.github.io/zallet/) |
| Sabar wallet Mai sauki | Zaino ko lightwalletd | [Zaino](https://github.com/zingolabs/zaino), [lightwalletd](https://github.com/zcash/lightwalletd) |
| Laburaren wallet | Crates na librustzcash | [librustzcash](https://github.com/zcash/librustzcash) |
| Wayoyin hannu | Android da SDKs na iOS | [Android](https://github.com/zcash/zcash-android-wallet-sdk), [iOS](https://github.com/zcash/zcash-swift-wallet-sdk) |
| Bayani dalla-dalla | Ƙa'idar sadarwa da ZIPs | [zips.z.cash](https://zips.z.cash) |

## Nodes

Node yana tantance yarjejeniyar nodes kuma yana riƙe da chain. Akwai nau'ikan aiwatarwa guda 2 da ake ci gaba da haɓakawa.

[Zebra](/zcash-tech/zebra-full-node) shi ne node na Zcash Foundation, an rubuta shi da Rust, kuma shi ne wanda yawancin jagorori ke ɗauka a matsayin misali yanzu. [Littafin Zebra](https://zebra.zfnd.org/) ya ƙunshi bayanin girka da tafiyar da shi, kuma ana gudanar da haɓakawarsa a [ma'ajiyar lambar](https://github.com/ZcashFoundation/zebra).

[Zakura](/zcash-tech/zakura-node) sabon node ne, marubutansa sun bayyana shi a matsayin …full node na Zcash mai jituwa da yarjejeniyar nodes, wanda aka gina don faɗaɗa girma…; yana da saurin daidaita bayanai, rage tubalan bayanai da yanayin daidaitawa da zcashd. Sean Bowe, wanda ya kafa Zcash, da Dev Ojha ne ke jagorantar sa. Lambar sa a buɗe take ƙarƙashin lasisin Apache 2.0 a [zakura-core/zakura](https://github.com/zakura-core/zakura).

ZecHub yana da shafin [Full Nodes](/zcash-tech/full-nodes) wanda ya yi bayani kan bambance-bambancen da ke tsakaninsu.

## Wallet na full node

zcashd ya haɗa wallet da node. Wannan wallet ɗin ya daina aiki, kuma [Zallet](https://github.com/zcash/zallet) ne ya maye gurbinsa. Littafin Zallet ya bayyana shi a matsayin …wallet na full node mai Zcash, wanda aka rubuta da Rust…, kuma an …gina shi domin ya maye gurbin wallet na zcashd….

Ku karanta gargaɗin tsaro kafin ku dogara da shi. Zallet yana cikin gwaji na beta, …ba a yi cikakken nazari a kansa ba…, sauye-sauyen da ba su dace da tsohon sigar ba …na iya faruwa a kowane lokaci, suna buƙatar ku goge wallet ɗin Zallet sannan ku sake ƙirƙirarsa…, kuma ba a riga an mayar da kowace hanyar RPC ta zcashd ba.

Idan kuna ƙaura da saitin da kuke da shi, ZecHub yana da jagorar [ƙaura daga zcashd zuwa Zebra da Zallet](/guides/migration-guide-zcashd-to-zebrad-zallet), da taƙaitaccen bayani na [Zallet](/using-zcash/zallet-quick-reference-guide).

## Sabobin wallet Mai sauki

Yawancin wallet ba sa tafiyar da node. Suna sadarwa da sabar da ke riƙe da chain kuma take mayar da taƙaitaccen bayaninsa.

[lightwalletd](https://github.com/zcash/lightwalletd) shi ne tsohon sabis ɗin, an rubuta shi da Go, kuma an bayyana shi a matsayin …sabis na baya da ke samar da hanyar sadarwa mai amfani da bandwidth kaɗan zuwa blockchain na Zcash…. [Zaino](/zcash-tech/zaino) shi ne sabon indexer, an rubuta shi da Rust, kuma yana karanta bayanai daga full node mai tantancewa maimakon ya riƙe nasa kwafin chain.

Takardun [Light Client Protocol](https://zcash.readthedocs.io/en/latest/lightwalletd/index.html) sun yi bayani kan ƙa'idar sadarwar kanta. Shafin [Lightwallet Nodes](/zcash-tech/lightwallet-nodes) ya yi bayani kan abin da waɗannan sabobin za su iya da ba za su iya gani game da mai amfani ba. Yana da kyau ku fahimci wannan kafin zaɓen sabar da za ku yi amfani da ita.

## Gina wallet

Yawancin aikin wallet yana gudana a cikin crates na Rust ƙarƙashin [librustzcash](https://github.com/zcash/librustzcash), waɗanda SDKs na wayoyin hannu da wasu wallet na kwamfuta ke amfani da su a matsayin tushe. An yi bayanin kowace crate a [docs.rs](https://docs.rs).

| Crate | Abin da ake amfani da ita |
|:--|:--|
| zcash_client_backend | …APIs don ƙirƙirar wallet Mai sauki na Zcash masu kariya ta sirri…, ciki har da daidaita bayanai da gina mu'amalar kudi |
| zcash_client_sqlite | …wallet Mai sauki na Zcash wanda ya dogara da SQLite…, matakin adana bayanai na abin da ke sama |
| zcash_keys | …sarrafa maɓallan Zcash da adireshoshin karbar kudi… |
| zcash_primitives | …nau'ikan aiwatarwa na ginshiƙan fasaha na Rust Zcash… |
| zcash_protocol | …ƙa'idar sadarwa ta Zcash, ƙa'idodin network da nau'ikan ƙima… |
| orchard | …ƙa'idar mu'amalar kudi ta Orchard Mai kariya ta sirri… |
| sapling-crypto | …laburaren sirrin lissafi na Zcash Sapling… |
| pczt | …kayan aikin software don aiki da mu'amalar kudi ta Zcash da aka ƙirƙira wani ɓangare…, ana amfani da su wajen sanya hannu da na'urorin hardware da na'urori da yawa |
| zip321 | URI na buƙatar biyan kudi, kamar yadda aka ayyana a ZIP 321 |

Don wayoyin hannu, [Android SDK](https://github.com/zcash/zcash-android-wallet-sdk) da [SDK na iOS](https://github.com/zcash/zcash-swift-wallet-sdk) suna kunshe da waɗannan laburaren. A da ana kiran ma'ajiyar lambar iOS da ZcashLightClientKit, saboda haka tsofaffin hanyoyin haɗi da labarai suna amfani da wannan suna.

## Bayani dalla-dalla da sirrin lissafi

[bayani dalla-dalla kan ƙa'idar sadarwa](https://zips.z.cash/protocol/protocol.pdf) shi ne tushen sahihin bayani game da yadda Zcash yake aiki, ciki har da yadda ake rubuta adireshoshin karbar kudi da maɓallai[](https://zips.z.cash/protocol/protocol.pdf#5.6%20Encodings%20of%20Addresses%20and%20Keys).

Ana gabatar da sauye-sauye da ƙayyade su a [ZIPs](https://zips.z.cash), kuma fihirisar tana nuna waɗanda har yanzu ake aiki a kai da waɗanda aka kammala. Ana fitar da sauye-sauyen yarjejeniyar nodes a cikin sabunta dokokin Zcash, kuma ZecHub yana bibiyar su a shafin [Sabunta Dokokin Zcash](/start-here/network-upgrades).

Don fahimtar sirrin lissafin da ke ƙasa da tsarin, ku karanta [Littafin halo2](https://zcash.github.io/halo2/index.html) da [Littafin Orchard](https://zcash.github.io/orchard/), tare da takardun crates na [halo2](https://docs.rs/halo2_proofs/latest/halo2_proofs/) da [orchard](https://docs.rs/orchard/latest/orchard/). [Littafin FROST](https://frost.zfnd.org/) ya yi bayani kan sa hannun masu ruwa da tsaki, kuma ZecHub yana da shafin [FROST](/zcash-tech/frost).

## Testnet

Testnet wani chain ne dabam mai tsabar kuɗi marasa ƙima, ana kiransu TAZ. Ana iya tafiyar da Zebra da Zakura a kansa, kuma [jagorar testnet](https://zcash.readthedocs.io/en/latest/rtd_pages/testnet_guide.html) ta yi bayani kan daidaita node.

[testnet.zcashexplorer.app](https://testnet.zcashexplorer.app/) abin binciken tubalan bayanai na testnet ne mai aiki, kuma akwai takwaransa na mainnet a [mainnet.zcashexplorer.app](https://mainnet.zcashexplorer.app/).

Samun TAZ shi ne ɓangaren da ya fi wahala, domin gidajen rabon kudin gwaji da aka haɗa daga tsofaffin takardu sun daina amsawa. [zcashfaucet.jinolabs.xyz](https://zcashfaucet.jinolabs.xyz) gidan rabon kudin gwaji ne da al'umma ke tafiyarwa; yana tafiyar da …node, wallet da Mai hakar ma'adinan crypto na kansa…, yana bayar da …ƙananan rabon z2z masu kariya ta sirri…, kuma yana sharɗanta karɓar kuɗi da …proof of work na browser maimakon kamfanin captcha…. Lambar sa a buɗe take ƙarƙashin lasisin MIT. Idan ba ya samuwa, ku yi tambaya a Zcash R&D Discord, kamar yadda takardun Zcash da kansu suka ba da shawara.

## Takardun gaba ɗaya

[ZcashTakardu](https://zcash.readthedocs.io/en/latest/) har yanzu su ne mafi faɗin tushen bayani guda ɗaya, sun ƙunshi batutuwan ƙa'idar sadarwa, haɗawa da hakar kudaden dijital. Ku karanta su da kulawa. An tsara su bisa sigar zcashd, saboda haka wasu sassa suna bayani kan node da ba ya aiki, yayin da sassan ƙa'idar sadarwa da wallet Mai sauki har yanzu suna da amfani. [Ƙirar Barazanar Manhajar WalletZcash](https://zcash.readthedocs.io/en/latest/rtd_pages/wallet_threat_model.html) da ke cikinsu ya dace a karanta kafin tsara duk wani abu da ya shafi sirrin kudi na mai amfani.

Idan kun kasance sababbi ga blockchain gaba ɗaya, [Mastering Bitcoin](https://github.com/bitcoinbook/bitcoinbook) shi ne littafin da aka fi ba da shawara don fahimtar ginshiƙan fasahar gama gari, kuma ana iya karanta shi gaba ɗaya kyauta. Bai ƙunshi mu'amalar kudi masu kariya ta sirri ba.

## Wasu kayan aikin da masu habbaka manhaja suka ambata

[Arti](https://docs.rs/arti/latest/arti/) shi ne nau'in aiwatarwa na Rust na Tor; zcash_client_backend yana amfani da shi wajen sarrafa zirga-zirgar wallet. Ana ambaton [Tailscale](https://github.com/tailscale/tailscale) don haɗawa da node ɗin da kuka tafiyar da kanku. [warp2](https://github.com/hhanh00/warp2) nau'in aiwatarwa ne na daidaita bayanai cikin sauri da Hanh ya yi, duk da cewa ba a sabunta shi ba tun 2023.

Idan kuna ginawa ta amfani da wakilin rubuta lamba na AI, [ZcashDabarun Wakili](/guides/zcash-agent-skills) sun ƙunshi Zcash Labs na zcash-skills: bayanai kan tsarin fasahar yanzu (Zakura, Ironwood, wallet Mai sauki, zcash.js) waɗanda wakilin ke karantawa kafin ya rubuta lamba. Ku duba kwanakin da aka tabbatar da su bisa shafukan sabunta dokokin Zcash.

## Al'umma da taruka

Ana tattauna haɓaka ƙa'idar sadarwa da wallet a [Zcash R&D Discord](https://discord.gg/6AK7keWFaK), yayin da [ZcashDandalin Al'umma](https://forum.zcashcommunity.com/) ke ɗauke da shawarwari masu tsawo da tattaunawar neman tallafi.

Sakamakon hackathon na baya-bayan nan yana nuna irin abubuwan da mutane ke ginawa: [ZecHub 2024](https://x.com/ZecHub/status/1845212469809033489), [ZecHub 2025](https://x.com/ZecHub/status/1975565960661635283) da [Zypherpunk Hackathon 2025](https://forum.zcashcommunity.com/t/zypherpunk-hackathon-winners/53985).

## Albarkatun da aka daina amfani da su

An ajiye su saboda tsofaffin labarai suna da hanyoyin haɗi zuwa gare su, kuma har yanzu su ne tushen bayani kan yadda node ɗin da aka daina amfani da shi yake aiki. Kada ku fara a nan.

[Littafin zcashd](https://zcash.github.io/zcash/) da bayanin RPC na [zcashd](https://zcash.github.io/rpc/) sun yi bayani kan manhajar da wa'adin amfani da ita ya ƙare a watan Yuli 2026[](https://zcash.github.io/zcash/user/end-of-life.html). An adana ma'ajiyar lambar [zcash/zcash](https://github.com/zcash/zcash) domin karatu kawai.

Idan kuna da wata albarka da za ku ƙara, ko kun lura cewa wani abu a nan ya tsufa, ku buɗe batun gyara ko buƙatar haɗa sauyi. Ƙungiyoyi ba koyaushe suke da isasshen lokaci don sabunta komai ba, kuma sanar da abin da kuka ci karo da shi yana taimakawa wajen nuna inda ya kamata a mayar da hankali kan jagororin.

**Sabuntawa na ƙarshe:** Agusta 2026
