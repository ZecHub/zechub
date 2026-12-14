<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/NU8.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Edit Page"/>
</a>

# NU8, A Sauƙaƙe

*Sabbin makullai ga gidan Zcash*

> **Matsayi a ranar 11 ga Disamba, 2026:** NU8 har yanzu daftari ne. [ZIP 280](https://zips.z.cash/zip-0280) yana da matsayin daftari. Ya tsara tsayin kunna Testnet a tubalin bayanai na 4,726,000, amma bai kayyade tsayin kunna Mainnet ba. Bayanai na iya sauyawa kafin a fitar da sabuntawar.

## A taƙaice

- NU8 shi ne sabunta dokokin Zcash na gaba na Zcash [network upgrade](/start-here/network-upgrades). Manufarsa ita ce shirya Zcash don kwamfutocin ƙididdigar quantum.
- Bayyane ga jama'a (transparent) ZEC zai sami sabon irin adireshin karbar kudi. Ana iya kashe kuɗin da aka aika zuwa gare shi da **Bonsai** kawai, tabbacin dijital da aka gina daga ayyukan hash.
- Pool na **Sapling** zai zama na fita kawai. Har yanzu za ku iya kashewa da motsa kuɗaɗen Sapling, amma ba za a iya ƙara sabbin kuɗi cikinsa ba.
- Mu'amalar kudi za ta sami sabon tsari, **v7**. Tsofaffin tsare-tsaren za su ci gaba da aiki.
- Tubalin bayanai za su ci gaba da kasancewa na daƙiƙa 25. Ba a tsara ranar kunna Mainnet ba tukuna.

---

![Infographic: a house with three doors. The glass showcase door is labeled Transparent ZEC. It shows a bonsai tree with the note Bonsai hash-based signatures and the line "Public keys are visible". The side door with an EXIT sign is the Sapling pool, which lets coins leave and stops new coins from entering. The vault safe is Ironwood, the home for private ZEC with quantum-recoverable notes. The bottom strip reads: blocks stay at 25 seconds, transaction format v7 under ZIP 248, and draft specifications with no Mainnet date as of December 11, 2026. The footer lists ZIP 280, ZIP 273, ZIP 274 and ZIP 219](/content-images/nu8-explained.webp)

## Ga wa aka tsara wannan

- Sabbin masu sha'awar da suka ga …NU8… ko …quantum-safe Zcash… a labarai, kuma suke son taƙaitaccen bayani
- Duk wanda yake ajiye ZEC a bayyane ga jama'a, a adireshin Sapling ko a wallet na na'urar ajiya
- Marubuta da masu daidaita tattaunawa da ke buƙatar shafi guda da za su iya haɗawa

<br/>

## Gidan Zcash

Ku yi tunanin Zcash a matsayin gida mai ƙofofi uku.

- **Shagon da bangon gilashi** shi ne ɓangaren da yake bayyane ga jama'a. Adireshoshin bayyane ga jama'a (`t`) suna aiki kamar na Bitcoin, kuma kowa na iya duba abin da ke ciki. Ƙididdigar manema labarai ta nuna cewa akwai kusan 7.45 miliyan ZEC a wurin waɗanda an riga an bayyana maɓallan jama'arsu ([Crypto Briefing](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)).
- **Ƙofar gefe** ita ce [Sapling](/zcash-tech/sapling), tsohon pool mai kariya ta sirri.
- **Akwatin tsaro** ita ce [Ironwood](/zcash-tech/ironwood), sabon pool mai kariya ta sirri. Ana iya matsar da Kimar kudi ta sirri a cikinsa zuwa wata yarjejeniya ta gaba mai jure hare-haren quantum.

Wata babbar kwamfutar quantum za ta iya buɗe tsoffin makullan wata rana, domin sun dogara da lissafin elliptic-curve. Babu irin wannan na'ura a yau. Masu habbaka manhajar Zcash sun fi son sauya makullan da wuri, tun kafin wani ya gwada buɗe ƙofar.

<br/>

## Abin da NU8 ke sauyawa

### Sabon makulli ga shagon

A yau ana kashe kuɗin bayyane ga jama'a da tabbacin dijital na ECDSA. Kwamfutar quantum za ta iya ƙirƙirar jabun tabbacin. NU8 yana ƙara sabon irin adireshin karbar kudi, inda ake kashe kuɗin cikinsa da **Bonsai** ([ZIP 274](https://zips.z.cash/zip-0274)). An gina Bonsai daga ayyukan hash kawai, kuma masu bincike ba su san wata hanya mai sauri ta kai hari kan ingantaccen hash ta amfani da quantum ba. Wallet na na'urar ajiya yana sanya hannu da shi cikin daƙiƙu. Dokokin shigar da shi cikin Zcash suna cikin [ZIP 273](https://zips.z.cash/zip-0273).

Tsofaffin kuɗaɗen da ake gani ga jama'a za su ci gaba da aiki, kuma za a kashe su kamar yadda ake yi a yau. Sabbin kuɗaɗen da aka aika zuwa sabon irin adireshin karbar kudi ne kawai za su sami sabon kariya, don haka mutane za su bukaci matsar da kuɗaɗensu sau ɗaya da zarar wallet sun fara tallafa wa hakan.

Har yanzu ana duba tsarin Bonsai, kuma ba a yi masa binciken tsaro mai zaman kansa ba tukuna.

### Sapling zai zama na fita kawai

Bayan NU8, ba za a iya saka wani sabon abu cikin pool na Sapling ba ([ZIP 219](https://zips.z.cash/zip-0219)). Har yanzu za ku iya kashe kuɗaɗen Sapling, aika su tsakanin adireshoshin Sapling, da fitar da su zuwa Ironwood ko wani wuri. Masu hakar ma'adinan crypto ba za su iya karɓar ladan tubalin bayanai cikin Sapling ba.

Dalili shi ne ba za a iya dawo da Kimar kudi ta sirri ta Sapling bayan an samu kutse ta quantum ba. Rufe hanyar shiga zai hana pool ƙara girma, kuma ya ba masu habbaka manhaja damar mai da hankali kan Ironwood. Zcash ta taɓa yin haka a baya. An rufe Sprout ga sabbin kuɗaɗe a Canopy, sannan Orchard a NU6.3.

Ba a daskarar da kuɗaɗen Sapling ɗinku ba.

### Sabon tsarin mu'amalar kudi, v7

Mu'amalar kudi tana kama da akwatin jigilar kaya mai sassa daban-daban. Tsarin v7 ([ZIP 248](https://zips.z.cash/zip-0248)) ya zo da jerin sassan da aka amince da su, kuma masu habbaka manhaja za su iya ƙara sababbi daga baya ba tare da sake tsara akwatin ba. Tsare-tsaren v5 da v6 za su ci gaba da aiki, kuma nodes za su karɓi duka ukun.

### Ƙarin ƙananan abubuwa

- ZIP 280 kuma ya lissafa dokokin cire Network Sustainability Mechanism ([ZIP 233](https://zips.z.cash/zip-0233)), takamaiman kudin sarrafa mu'amalar ([ZIP 2002](https://zips.z.cash/zip-2002)), da sauyin tallafi ([ZIP 1018](https://zips.z.cash/zip-1018)) wanda zai ƙirƙiri sabon akwatin ajiya na wani asusun ci gaban gaba da kare hakkin doka, sannan ya matsar da 50,000 ZEC daga kuɗaɗen Zcash Community Grants zuwa Network Sustainability Mechanism.
- Masu habbaka manhaja suna gano sabuntawar da ID na reshen yarjejeniyar nodes, `0x42E13092`.

<br/>

## Abin da NU8 ba ya yi

- Ba ya sa rukunonin masu kariya ta sirri su zama masu jure hare-haren quantum gaba ɗaya. Wannan pool zai zo a wani mataki na gaba, kuma NU8 yana share masa fagen.
- Yana barin tubalin bayanai a daƙiƙa 25, saurin da [NU7](/zcash-tech/nu7) suka tsara a ranar 6 ga Nuwamba, 2026. An yi watsi da ra'ayin tubalin bayanai na daƙiƙa 20.
- Ba shi da ranar Mainnet. Za a tsara tsayin kunnawa a cikin ZIP 280 da zarar an kammala ƙayyadaddun bayanai.

<br/>

## Abin da kuke buƙatar yi

### Idan kuna da ZEC

A yanzu, babu komai. Da zarar an fitar da sabunta wallet mai tallafa wa NU8 kuma an tsara tsayin kunnawa:

1. Sabunta wallet ɗinku.
2. Matsar da kuɗaɗen da ake gani ga jama'a zuwa sabon adireshin karbar kudi na ku na jure hare-haren quantum.
3. Matsar da kuɗaɗen Sapling zuwa Ironwood ta amfani da kayan aikin ƙaura da wallet ɗinku ke bayarwa.

Za a ci gaba da iya kashe tsofaffin kuɗaɗe, saboda haka babu buƙatar gaggawa.

### Idan kuna gina wallet

Mataki na ɗaya: ƙara ID na reshen NU8, kuma ku samo tsayin kunnawa daga tushe masu zaman kansu da dama, misali biyu cikin uku. Mataki na biyu, bayan kammala ƙayyadaddun bayanai: karɓar kuɗi a sababbin adireshoshin, nuna ma'auni, sanya hannu, Ledger da firmware na Keystone, kayan aikin ƙaura, da kariya daga sake amfani da maɓallan amfani sau ɗaya.

### Idan kuna tafiyar da dandali na cinikin kudaden dijital ko pool na hakar ma'adinan dijital

Ba za a iya biyan ladan tubalin bayanai zuwa Sapling ba, kuma saka sabbin kuɗaɗe cikin Sapling ba zai ƙara aiki ba. Ku shirya amfani da adireshoshin biyan kuɗi na Ironwood ko waɗanda ake gani ga jama'a, da kuma sabon nau'in adireshin karbar kudi da zarar an kammala ƙayyadaddun bayanai.

<br/>

## Ƙuri'ar masu riƙe da kuɗi

An gudanar da ƙuri'ar masu riƙe da kuɗi mai zaman kanta daga 5 ga Disamba har zuwa ƙarfe 8 na safe EST a ranar 8 ga Disamba, 2026 (sanarwar [announcement](https://x.com/ZakuraZcash/status/2129364079995478024) ta fito daga Zakura). Ta yi tambayoyi uku: sa hannun da ya dogara da hash don mu'amalolin kudi na bayyane ga jama'a, dakatarwar wucin gadi ta Ironwood idan an tabbatar da wata matsalar tsaro, da kashe damar saka kuɗi cikin Sapling. Kimanin 1.63 miliyan ZEC ne suka shiga, kuma kowace amsa ta samu sama da 99.5% na ƙuri'un …eh… ([The Block](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502), [CoinMarketCap](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)).

Ƙuri'ar ba ta da ikon ɗaure hukunci. ZODL ta goyi bayan manufofin dukkan matakai ukun, amma ba ta amince da ƙuri'ar kanta ba. Ta kuma bayyana cewa saka kuɗi cikin Sapling yana cikin daftarin iyakar NU8 (matsayin [ZODL a kan Zcash Community Forum](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)). Masu habbaka manhaja suna tsara sabuntawar ta hanyar ZIPs. Dakatarwar Ironwood tambaya ce kawai a ƙuri'ar, don amfani da ita idan an samu gaggawar tsaro, kuma NU8 ba ta da irin wannan makunnin kashewa. Duba [Ƙuri'ar Masu Riƙe da Kuɗi Masu Kariya ta Sirri](/zcash-tech/shielded-coinholder-voting).

<br/>

## Kurakurai da aka saba yi

- **…NU8 ya sa dukkan Zcash sun zama masu jure hare-haren quantum.…** Ya shafi ɓangaren da ake gani ga jama'a kuma ya fara rufe Sapling. Pool mai kariya ta sirri wanda zai jure hare-haren quantum gaba ɗaya zai zo a wani mataki na gaba.
- **…Adireshin t nawa na da ya zama amintacce da kansa.…** Kuɗaɗen da aka matsar zuwa sabon adireshin karbar kudi na jure hare-haren quantum ne kawai za su sami kariyar.
- **…Za a daskarar da kuɗaɗen Sapling nawa.…** Ana iya ci gaba da kashewa da ƙaura bayan NU8.
- **…Ƙuri'ar ta yanke shawarar NU8.…** Ƙuri'ar ba ta da ikon ɗaure hukunci. ZIPs da masu habbaka manhaja ne ke tsara sabuntawar.
- **…Bonsai ita ce ZIP 248.…** Bonsai ita ce ZIP 274. ZIP 248 shi ne tsarin mu'amalar kudi.
- **…Tubalin bayanai za su ƙara sauri.…** Tubalin bayanai za su ci gaba da kasancewa na daƙiƙa 25.

<br/>

## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| NU8 | Sabunta dokokin Zcash na gaba, wanda aka ayyana a Zcash network upgrade, kuma aka bayyana a ZIP 280 |
| Post-quantum | An tsara shi don jure hare-haren babbar kwamfutar quantum |
| Bonsai | Tsarin tabbacin dijital da aka gina daga ayyukan hash, don kuɗaɗen da ake gani ga jama'a (ZIP 274) |
| Transparent address | Adireshin jama'a da yake farawa da `t`, wanda yake aiki kamar adireshin Bitcoin |
| Sapling | Tsohon pool mai kariya ta sirri, wanda zai zama na fita kawai |
| Ironwood | Sabon pool mai kariya ta sirri, wurin ajiyar ZEC na sirri |
| v7 transaction | Sabon tsarin mu'amalar kudi daga ZIP 248 |
| Consensus branch ID | Lambar da ke gano jerin dokokin network |

<br/>

## Albarkatu

- [ZIP 280: Ƙaddamar da NU8 Network Upgrade](https://zips.z.cash/zip-0280)
- [ZIP 273: Yarjejeniyar bayyane ga jama'a ta bayan quantum](https://zips.z.cash/zip-0273)
- [ZIP 274: Bonsai, tsarin sa hannun bayyane ga jama'a na bayan quantum](https://zips.z.cash/zip-0274)
- [ZIP 219: Kashe ƙara sabon ƙima zuwa pool ɗin ƙimar Sapling Chain](https://zips.z.cash/zip-0219)
- [ZIP 248: Tsarin mu'amalar kudi mai faɗaɗawa](https://zips.z.cash/zip-0248)
- [Zcash Community Forum: Matsayin ZODL game da ƙuri'ar masu riƙe da kuɗi mai zaman kanta](https://forum.zcashcommunity.com/t/zodls-position-on-the-independent-coinholder-poll/59952)
- [Zakura: Sanarwar ƙuri'ar masu riƙe da kuɗi a X (5 ga Disamba, 2026)](https://x.com/ZakuraZcash/status/2129364079995478024)
- [The Block: Masu riƙe da Zcash sun goyi bayan sabuntawar bayan quantum a ƙuri'ar da kusan kowa ya amince da ita (8 ga Disamba, 2026)](https://www.theblock.co/news/ecosystems/2026-12-08-zcash-holders-back-post-quantum-upgrades-shielded-pool-safeguards-near-unanimous-vote-451502)
- [CoinMarketCap Academy: Masu riƙe da Zcash sun goyi bayan matakan tsaro uku na quantum](https://coinmarketcap.com/academy/article/zcash-holders-vote-quantum-security-measures)
- [Crypto Briefing: Masu habbaka manhajar Zcash sun bayyana Bonsai (Disamba 2026)](https://cryptobriefing.com/zcash-bonsai-quantum-resistant-upgrade/)

<br/>

## Shafuka masu alaƙa

- [NU7](/zcash-tech/nu7)
- [Bonsai, A Sauƙaƙe](/zcash-tech/bonsai)
- [Ironwood](/zcash-tech/ironwood)
- [Sapling](/zcash-tech/sapling)
- [Shin Zcash na bayan quantum ne?](/zcash-tech/is-zcash-post-quantum)
- [Tsaron Bayan Quantum](/zcash-tech/post-quantum-security)
- [Ƙuri'ar Masu Riƙe da Kuɗi Masu Kariya ta Sirri](/zcash-tech/shielded-coinholder-voting)
- [Zcash Sabunta Dokokin Network](/start-here/network-upgrades)

_[Olly Okeev](https://x.com/OllyOkeev) ne ya rubuta don ZecHub._
