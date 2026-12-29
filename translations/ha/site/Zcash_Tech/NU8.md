<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, A Sauƙaƙe

*Sabbin makullai ga gidan Zcash*

> **Matsayi a ranar 19 ga Disamba, 2026:** An kunna NU8 a babban hanyar sadarwa (Mainnet) a tubalin bayanai (block) na **3,685,000** a ranar 17 ga Disamba, 2026, da ƙarfe 03:33 UTC (da yammacin 16 ga Disamba bisa lokutan Amurka). [ZIP 280](https://zips.z.cash/zip-0280) ya ƙayyade wannan lambar tubalin bayanai a ranar 13 ga Disamba, 2026; har yanzu yana matsayin daftari (Draft). An kunna NU8 a hanyar sadarwar gwaji (Testnet) a tubalin bayanai na 4,726,000.

## A Taƙaice

- NU8 shi ne sabon Zcash [sabunta dokokin Zcash (network upgrade)](/start-here/network-upgrades). Manufarsa ita ce shirya Zcash domin zamanin kwamfutocin kwantam (quantum computers).
- Sashen ZEC da yake bayyane ga jama'a (transparent) ya sami sabon nau'in adireshin karbar kudi (address). Ana iya kashe kuɗin da aka aika can ne kawai da **Bonsai**, wani tabbacin dijital (signature) da aka gina daga ayyukan hash (hash functions).
- Pool (pool) na **Sapling** zai ba da damar fitar da kuɗi kawai. Har yanzu za ku iya kashe kuɗin Sapling ko ku motsa su, amma sabbin kuɗi ba za su iya shiga ba.
- Mu'amalar kudi (transaction) ta sami sabon tsari, **v7**. Tsofaffin tsare-tsaren za su ci gaba da aiki.
- Ana ci gaba da samar da tubalin bayanai duk bayan daƙiƙa 25. An kunna NU8 a babban hanyar sadarwa a tubalin bayanai na 3,685,000 a ranar 17 ga Disamba, 2026.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, activated on Mainnet at block 3,685,000 on December 17, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Wa Wannan Shafin Ya Shafa?

- Sabbin masu karatu da suka ga “NU8” ko “Zcash mai jure barazanar kwantam” a labarai, kuma suke son taƙaitaccen bayani
- Duk wanda yake ajiye ZEC a adireshin karbar kudi da yake bayyane ga jama'a, ko a adireshin karbar kudi na Sapling, ko a wallet na na'urar ajiya (hardware wallet)
- Marubuta da masu kula da tattaunawa da suke buƙatar shafi guda da za su iya bayar da mahadarsa

<br/>

## Gidan Zcash

Ku ɗauki Zcash a matsayin gida mai ƙofofi 3.

- **Gaban shago na gilashi** shi ne sashen da yake bayyane ga jama'a. Adireshoshin `t` da suke bayyane ga jama'a suna aiki kamar na Bitcoin, kuma kowa zai iya leƙawa ciki. Bisa ƙiyasin kafafen labarai, akwai kimanin ZEC miliyan 7.45 a wurin waɗanda maɓallansu na jama'a (public keys) sun riga sun bayyana ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ƙofar gefe** ita ce [Sapling](/zcash-tech/sapling), tsohon pool Mai kariya ta sirri (shielded).
- **Akwatin ƙarfe na ajiya** shi ne [Ironwood](/zcash-tech/ironwood), sabon pool Mai kariya ta sirri. Za a iya matsar da kowace Kimar kudi ta sirri (note) da ke cikinsa zuwa ƙa'idar sadarwa mai jure barazanar kwantam (post-quantum protocol) a nan gaba.

Wata rana babbar kwamfutar kwantam za ta iya buɗe tsofaffin makullan ba tare da maɓallinsu ba, domin suna dogara da lissafin lanƙwasassun siffofin elliptic (elliptic-curve math). A yau babu irin wannan na'ura. Kowane mai habbaka manhaja (developer) na Zcash ya fi son a sauya makullan tun da wuri, kafin wani ya fara gwada hannun ƙofar.

<br/>

## Abin da NU8 Ya Sauya

### Sabon makulli ga gaban shago

A yau, ana kashe kuɗin da yake bayyane ga jama'a ta amfani da tabbacin dijital na ECDSA. Kwamfutar kwantam za ta iya ƙirƙirar jabu irin wannan tabbacin. NU8 ya ƙara sabon nau'in adireshin karbar kudi da ake kashe kuɗin da ke cikinsa da **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). An gina Bonsai daga ayyukan hash kawai, kuma masu bincike ba su san wata hanya mai sauri da kwamfutar kwantam za ta iya kai hari ga ingantaccen hash ba. Wallet na na'urar ajiya yana samar da tabbacin dijital da shi cikin 'yan daƙiƙu. Dokokin shigar da shi cikin Zcash suna cikin [ZIP 273](https://zips.z.cash/zip-0273).

Tsofaffin kuɗin da suke bayyane ga jama'a za su ci gaba da aiki, kuma za a ci gaba da kashe su kamar yadda ake yi a yau. Kuɗin da aka aika zuwa sabon nau'in adireshin karbar kudi ne kawai za su sami sabuwar kariyar, saboda haka masu kuɗi za su buƙaci su motsa kuɗinsu da zarar manhajojin wallet (wallet) sun fara tallafa masa.

Har yanzu ana nazarin tsarin Bonsai, kuma ba a yi masa binciken tsaro mai zaman kansa ba tukuna.

### Daga Sapling ana iya fitar da kuɗi kawai

Bayan NU8, babu sabon kuɗin da zai iya shiga pool na Sapling ([ZIP 219](https://zips.z.cash/zip-0219)). Har yanzu za ku iya kashe kuɗin Sapling, ku aika su tsakanin adireshoshin Sapling, ko ku fitar da su zuwa Ironwood ko wani wuri. Mai hakar ma'adinan crypto (miner) ba zai ƙara iya karɓar ladan tubalin bayanai a Sapling ba.

Dalili kuwa shi ne, ba za a iya dawo da Kimar kudi ta sirri ta Sapling ba idan kwamfutar kwantam ta karya kariyar. Rufe hanyar shiga yana hana pool ƙara girma, kuma yana ba duk mai habbaka manhaja damar mayar da hankali kan Ironwood. Zcash ya taɓa yin haka. An hana sabbin kuɗi shiga Sprout a lokacin Canopy, haka kuma an hana su shiga Orchard a lokacin NU6.3.

Ba a daskarar da kuɗin Sapling ɗinku ta hanyar NU8 ba. Wata shawara dabam za ta dakatar da duk kashewar Sapling daga ranar 12 ga Janairu, 2027. Ba a yanke shawara ba tukuna. Ku duba [Fitar da ZEC daga Sapling](/using-zcash/moving-out-of-sapling) don sanin abin da za ku yi kafin lokacin.

### Sabon tsarin mu'amalar kudi, v7

Mu'amalar kudi tana kama da kwalin jigilar kaya mai ɗakuna. Tsarin v7 ([ZIP 248](https://zips.z.cash/zip-0248)) ya zo da jerin ɗakunan da aka amince da su, kuma mai habbaka manhaja zai iya ƙara sababbi daga baya ba tare da sake tsara kwalin ba. Tsarin v5 da na v6 za su ci gaba da inganci, kuma kowace na'urar node (node) tana karɓar dukkan tsarin 3.

### Sauran ƙananan sauye-sauye

- ZIP 280 ya kuma lissafa dokokin cire Tsarin Dorewar Hanyar Sadarwa (Network Sustainability Mechanism) ([ZIP 233](https://zips.z.cash/zip-0233)), dokokin fayyace kudin sarrafa mu'amalar (fee) ([ZIP 2002](https://zips.z.cash/zip-2002)), da sauyin tsarin bayar da kuɗi ([ZIP 1018](https://zips.z.cash/zip-1018)) da ya kafa sabon ma'ajin kuɗi mai kullewa don asusun raya manhaja da kariya ta shari'a a nan gaba, sannan ya tura ZEC 50,000 daga kuɗin Zcash Community Grants zuwa Tsarin Dorewar Hanyar Sadarwa.
- Mai habbaka manhaja yana gane wannan sabuntawa ta lambar gano reshen yarjejeniyar nodes (consensus branch ID) ɗinsa, `0x42E13092`.

<br/>

## Abin da NU8 Bai Yi Ba

- Bai sa Rukunin ZEC masu kariya ta sirri (shielded pools) su zama masu cikakkiyar kariya daga barazanar kwantam ba. Wannan sabon pool zai zo a wani mataki na gaba, kuma NU8 yana share masa fage.
- Ana ci gaba da samar da tubalin bayanai duk bayan daƙiƙa 25, wato saurin da [NU7](/zcash-tech/nu7) ya ƙayyade a ranar 6 ga Nuwamba, 2026. An yi watsi da shawarar samar da tubalin bayanai duk bayan daƙiƙa 20.

<br/>

## Abin da Ya Kamata Ku Yi

### Idan kuna riƙe da ZEC

A yanzu, ba sai kun yi komai ba. Idan wallet ɗinku ya fitar da sabuntawa mai tallafa wa NU8:

1. Ku sabunta wallet ɗinku.
2. Ku motsa kuɗin da suke bayyane ga jama'a zuwa sabon adireshin karbar kudi na ku mai jure barazanar kwantam.
3. Ku motsa kuɗin Sapling zuwa Ironwood ta amfani da kayan aikin software na ƙaura (migration tool) da wallet ɗinku ya tanada.

Tsofaffin kuɗaɗen da suke bayyane ga jama'a [transparent] za su ci gaba da kasancewa abin kashewa, don haka babu buƙatar gaggauta kashe su. Sapling ya bambanta: ana shawarar dakatarwa a ranar 12 ga Janairu, 2027, don haka [motsa Sapling kuɗaɗe](/using-zcash/moving-out-of-sapling) kafin lokacin.

### Idan kuna gina wallet

NU8 yana aiki a babban hanyar sadarwa, don haka an riga an ƙayyade lambar reshen da lambar tubalin bayanai na kunnawa. Ku ƙara tallafi don karɓar kuɗi a sabbin adireshoshin, nuna ma'aunin kuɗi, samar da tabbacin dijital, manhajar cikin na'ura (firmware) ta Ledger da Keystone, kayan aikin software na ƙaura, da kariya daga sake amfani da maɓallan da aka tanada don amfani sau 1 kawai.

### Idan kuna tafiyar da node

NU8 yana aiki tun daga tubalin bayanai na 3,685,000. Sigar node da ba ta tallafa wa NU8 a babban hanyar sadarwa ba ta tsaya kafin wannan lambar tubalin bayanai, kuma ta yanke daga hanyar sadarwar. Don haka ku sabunta idan ba ku riga kun yi ba.

- **Zebra**: Ku fi son amfani da [8.0.1](https://github.com/ZcashFoundation/zebra/releases/tag/v8.0.1) (ko 8.0.0). Dukansu suna bin NU8. Za a tallafa musu har zuwa tubalin bayanai na 3,777,123 (wajen 12 ga Janairu, 2027).
- **Zakura**: Ku fi son amfani da [1.10.2](https://github.com/zakura-core/zakura/releases/tag/v1.10.2) (ko 1.10.1 / 1.10.0). Dukkansu suna tallafa wa NU8 a babban hanyar sadarwa. Wa'adin tallafi zai ƙare wajen tubalin bayanai na 3,728,739 (ƙarshen Disamba 2026).
- **lightwalletd**: Ku sabunta zuwa [v0.7.0](https://github.com/zcash/lightwalletd/releases/tag/v0.7.0). Sigar v0.6.3 da waɗanda suka gabace ta ba sa iya karanta mu'amalar kudi ta V7, kuma suna daina daidaitawa da hanyar sadarwa a tubalin bayanai na 3,685,000.

### Idan kuna tafiyar da dandali na cinikin kudaden dijital ko pool na hakar kudaden dijital

Ba za a iya biyan ladan tubalin bayanai zuwa Sapling ba, kuma ba za a ƙara iya saka sabbin kuɗi a ƙarƙashin kariya ta sirri a Sapling ba. Ku yi shirin amfani da adireshoshin biyan kuɗi na Ironwood ko waɗanda suke bayyane ga jama'a, kuma ku shirya wa sabon nau'in adireshin karbar kudi.

<br/>

## Ƙuri'ar jin ra'ayin masu riƙe da kuɗi

An gudanar da ƙuri'ar jin ra'ayin masu riƙe da kuɗi mai zaman kanta daga ranar 5 ga Disamba har zuwa ƙarfe 8 na safe EST a ranar 8 ga Disamba, 2026 ([sanarwar](https://x.com/ZakuraZcash/status/2129364079995478024) ta fito daga Zakura). An yi tambayoyi 3: Ko a yi amfani da tabbacin dijital da aka gina daga ayyukan hash don mu'amalar kudi da take bayyane ga jama'a, ko a dakatar da Ironwood na ɗan lokaci idan an tabbatar da wata kafa ta tsaro, da kuma ko a hana saka kuɗi a Sapling. An yi amfani da kimanin ZEC miliyan 1.63 wajen kaɗa ƙuri'ar, kuma kowace tambaya ta sami amsar “eh” fiye da 99.5% ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Sakamakon ƙuri'ar bai zama wajibi a bi ba. ZODL ya goyi bayan manufofin dukkan matakan 3, amma bai amince da ƙuri'ar kanta ba. Ya kuma nuna cewa batun saka kuɗi a Sapling ya riga ya shiga cikin abubuwan da daftarin NU8 ya ƙunsa ([Matsayin ZODL a Dandalin Al'ummar Zcash](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Kowane mai habbaka manhaja yana taimakawa wajen tsara sabuntawar ta hanyar ZIPs. Batun dakatar da Ironwood tambaya ce kawai a ƙuri'ar game da yanayin gaggawa, kuma NU8 ba shi da irin wannan hanyar dakatarwa. Ku duba [Zaɓen Masu Riƙe da Kuɗi Mai kariya ta sirri](/zcash-tech/shielded-coinholder-voting).

<br/>

## Kurakuran fahimta da aka saba yi

- **“NU8 ya sa dukkan Zcash ya zama mai cikakkiyar kariya daga barazanar kwantam.”** Ya shafi ɓangaren da yake bayyane ga jama'a, kuma ya fara rufe Sapling. Pool Mai kariya ta sirri da zai ba da cikakkiyar kariya daga barazanar kwantam zai zo ne a wani mataki na gaba.
- **“Tsohon adireshin karbar kudi na nau'in t-address zai sami kariya da kansa.”** Kuɗin da aka motsa zuwa sabon adireshin karbar kudi mai jure barazanar kwantam ne kawai za su sami kariyar.
- **“NU8 ya daskarar da kuɗina na Sapling.”** Ana ci gaba da iya kashe kuɗi da yin ƙaura bayan NU8. Ana ba da shawarar tsayarwa daga 12 ga Janairu, 2027 a matsayin wani batu dabam, kuma ba a yanke shawara a kai ba tukuna.
- **“Ƙuri'ar ce ta yanke shawara kan NU8.”** Sakamakon ƙuri'ar bai zama wajibi a bi ba. An ƙayyade sabuntawar ta hanyar ZIPs da aikin masu habbaka manhaja.
- **“Bonsai shi ne ZIP 248.”** Bonsai shi ne ZIP 274. ZIP 248 shi ne tsarin mu'amalar kudi.
- **“Za a sake ƙara saurin samar da tubalin bayanai.”** Ana ci gaba da samar da tubalin bayanai duk bayan daƙiƙa 25.

<br/>

## Ƙamus

| Kalma | Ma'ana a sauƙaƙe |
|---|---|
| NU8 | Sabon sabunta dokokin Zcash na Zcash (an kunna shi a babban hanyar sadarwa a tubalin bayanai na 3,685,000), kamar yadda aka bayyana a ZIP 280 |
| Post-quantum | An ƙera shi don ya jure hare-haren babbar kwamfutar kwantam |
| Bonsai | Tsarin tabbacin dijital da aka gina daga ayyukan hash don kuɗin da suke bayyane ga jama'a (ZIP 274) |
| Transparent address | Adireshin karbar kudi da kowa zai iya gani, wanda yake farawa da `t` kuma yake aiki kamar adireshin karbar kudi na Bitcoin |
| Sapling | Tsohon pool Mai kariya ta sirri, wanda za a iya fitar da kuɗi daga cikinsa kawai |
| Ironwood | Sabon pool Mai kariya ta sirri, wurin ajiye ZEC cikin sirri |
| v7 transaction | Sabon tsarin mu'amalar kudi daga ZIP 248 |
| Consensus branch ID | Lambar da ake amfani da ita don gane wani rukuni na dokokin hanyar sadarwa |

<br/>

## Majiyoyi

- [ZIP 280: Aiwatar da Sabunta dokokin Zcash na NU8](https://zips.z.cash/zip-0280)
- [ZIP 273: Ƙa'idar Sashen da Yake Bayyane ga Jama'a Mai Jure Barazanar Kwantam](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, Tsarin Tabbacin Dijital Mai Jure Barazanar Kwantam don Sashen da Yake Bayyane ga Jama'a](https://zips.z.cash/zip-0274)
- [ZIP 219: Hana Ƙara Sabbin Kuɗi a Pool na Kuɗin da Ke Kan Chain (chain) na Sapling](https://zips.z.cash/zip-0219)
- [ZIP 248: Tsarin Mu'amalar kudi da Za a Iya Faɗaɗawa](https://zips.z.cash/zip-0248)
- [Dandalin Al'ummar Zcash: Matsayin ZODL Kan Ƙuri'ar Jin Ra'ayin Masu Riƙe da Kuɗi Mai Zaman Kanta](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Sanarwar ƙuri'ar jin ra'ayin masu riƙe da kuɗi a X (5 ga Disamba, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Masu riƙe da Zcash sun goyi bayan sabuntawa masu jure barazanar kwantam a ƙuri'ar da kusan kowa ya amince (8 ga Disamba, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Masu riƙe da Zcash sun goyi bayan matakan kariya daga barazanar kwantam guda 3](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Masu aikin mai habbaka manhaja na Zcash sun gabatar da Bonsai (Disamba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Shafuka masu alaƙa

- [NU7](/zcash-tech/nu7)
- [Bonsai, A Sauƙaƙe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Shin Zcash Yana Jure Barazanar Kwantam?](/zcash-tech/is-zcash-post-quantum)
- [Kariya daga Barazanar Kwantam](/zcash-tech/post-quantum-security)
- [Zaɓen Masu Riƙe da Kuɗi Mai kariya ta sirri](/zcash-tech/shielded-coinholder-voting)
- [Sabunta dokokin Zcash na Zcash](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev) ne ya rubuta wa ZecHub._
