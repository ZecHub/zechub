<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/Canopy.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# Canopy

> Canopy ya fara aiki a Zcash mainnet a tubalin bayanai na 1,046,400 (18 ga Nuwamba, 2020 UTC).

Abin da za ku koya: yadda Zcash ya ci gaba da tallafa wa ci gabansa da kansa bayan ladar waɗanda suka kafa ta ƙare, da yadda Canopy ya tsara rabon kuɗin tallafi wanda sabuntawa na baya suka ci gaba da amfani da shi.

Canopy ita ce sabunta dokokin Zcash ta biyar ta Zcash, wadda kuma aka kira Network Upgrade 4 (NU4). [ZIP ne suka tura ta a 251](https://zips.z.cash/zip-0251), kuma ta fara aiki a tubalin bayanai na 1,046,400 na mainnet a ranar 18 ga Nuwamba, 2020 (UTC), a daidai lokacin da rabin farko na ladar tubalin bayanai ta Zcash ya faru. Canopy ta fi mayar da hankali kan tsarin tafiyar da mulki da manufofin kuɗi. Ta kawo ƙarshen ladar waɗanda suka kafa ta ta asali, sannan ta fara sabon Asusun Ci Gaban Zcash, wanda ke biyan Electric Coin Company, Zcash Foundation da waɗanda suka sami tallafin kudi masu zaman kansu. Manufar wannan asusu ta samo asali ne daga dogon tsarin tafiyar da mulki na al'umma a shekarar 2019.

Dalilin da ya sa wannan yake da muhimmanci. Zcash na tallafa wa ci gabanta da kanta daga ladar tubalin bayanai, domin ba ta da kamfani a bayanta. An tsara ladar waɗanda suka kafa ta, wadda ta biya kuɗin farkon shekarunta, ta ƙare a rabin farko. Canopy ita ce madadinta: ta karkatar da wani kaso tsayayye na kowace ladar tubalin bayanai zuwa Asusun Ci Gaba, kuma ta ƙayyade waɗanda za su karɓi kuɗin. An inganta wannan tsarin ta sabuntawa na baya-bayan nan, har zuwa [NU6.1](../zcash-tech/nu6-1).

![Before Canopy the founders reward funded development and was set to end at the first halving. After Canopy the Development Fund takes 20 percent of each block reward and runs to the second halving in 2024](/content-images/canopy-founders-to-devfund-010676e799.webp)

## Asusun ci gaba

Canopy ta kawo ƙarshen ladar waɗanda suka kafa ta ta asali, ta maye gurbinta da Asusun Ci Gaba na Zcash. Wannan canji ya faru a tubalin bayanai ɗaya da rabin farko na Zcash, lokacin da ladar tubalin bayanai ta ragu daga 6.25 ZEC zuwa 3.125 ZEC. Don haka ladar da masu hakar ma'adinan crypto suka samu ta ragu da rabi a rana ɗaya da wani sabon kaso na wannan ƙaramin ladar ya fara zuwa ga ci gaba.

An tsara asusun ya yi aiki na tsawon shekaru huɗu, daga rabin farko na Nuwamba 2020 har zuwa rabin na biyu a 2024. An rubuta manufar da aka amince da ita a matsayin [ZIP 1014](https://zips.z.cash/zip-1014). Tsarin yarjejeniyar nodes da ke tura kuɗin shi ne tsarin rarraba kuɗi: [ZIP 207](https://zips.z.cash/zip-0207) ya gabatar da hanyar gama-gari ta tura wani ɓangare na tallafin tubalin bayanai ga waɗanda aka ayyana za su karɓa, kuma [ZIP 214](https://zips.z.cash/zip-0214) ya tsara takamaiman ƙa'idoji da adireshoshin karbar kudi na Asusun Ci Gaba.

## Yadda ake raba kuɗin

Asusun Ci Gaba yana karɓar kashi 20 cikin ɗari na kowace ladar tubalin bayanai. Masu hakar ma'adinan crypto suna riƙe sauran kashi 80 cikin ɗari. Daga nan ake raba wannan kashi 20 cikin ɗari gida uku, bisa ga ZIP 1014.

1. Kashi 35 cikin ɗari ga Aikin Bootstrap, ƙungiyar iyayen Electric Coin Company.
2. Kashi 25 cikin ɗari ga Zcash Foundation.
3. Kashi 40 cikin ɗari ga Manyan Tallafi, waɗanda ke tallafa wa ayyuka masu zaman kansu kuma Zcash Foundation ke gudanarwa. Daga baya Manyan Tallafi suka zama Zcash Community Grants (ZCG).

Idan aka auna da dukan ladar tubalin bayanai, maimakon asusun kaɗai, rabon ya zama kashi 7 cikin ɗari ga Electric Coin Company, kashi 5 cikin ɗari ga Zcash Foundation, da kashi 8 cikin ɗari ga Manyan Tallafi. Duk hanyoyin bayyana rabon suna nufin lambobi iri ɗaya ne.

![The Development Fund is 20 percent of each block reward, split 35 percent to Bootstrap and the Electric Coin Company, 25 percent to the Zcash Foundation, and 40 percent to Major Grants](/content-images/canopy-dev-fund-split-005bf6f2dd.webp)

## Canjin pool na Sprout

Canopy ta kuma fara dakatar da amfani da pool mafi tsufa mai kariya ta sirri. Sprout shi ne pool na farko mai kariya ta sirri na Zcash, kuma Canopy ta fara rage amfani da shi ta hanyar [ZIP 211](https://zips.z.cash/zip-0211).

Daga lokacin da Canopy ta fara aiki, ba za a iya ƙara sabon ƙima cikin pool na Sprout ba. A fasaha, dole ne filin vpub_old na kowace JoinSplit ya zama sifili. Ana iya ci gaba da cire kuɗin da ke cikin Sprout, don haka ba a hana kowa samun kuɗinsa, amma pool ɗin zai ci gaba da raguwa kawai daga wannan lokaci. Wannan shi ne mataki na farko zuwa ga soke pool na Sprout na gargajiya a ƙarshe, a madadin sabbin pool masu kariya ta sirri.

![Before Canopy, value could both enter and leave the Sprout pool. After Canopy, no new value can enter but withdrawals are still allowed](/content-images/canopy-sprout-pool-f5166aa049.webp)

## Ƙarin bayanan fasaha

Tare da sauye-sauyen kuɗin tallafi, Canopy ta ƙunshi ƙananan ZIPs biyu na fasaha. [ZIP 212](https://zips.z.cash/zip-0212) ya sauya yadda mai karɓa ke samar da sirrin wucin gadi na Sapling, ta hanyar samo shi daga rubutaccen bayanin Kimar kudi ta sirri. [ZIP 215](https://zips.z.cash/zip-0215) ya fayyace ƙa'idojin tantance tabbacin dijital na Ed25519, don haka duk node su yarda da ainihin waɗanne tabbaci ne ingantattu.

## A taƙaice

- Canopy (NU4) ta fara aiki a tubalin bayanai na 1,046,400 na mainnet (18 ga Nuwamba, 2020 UTC) — tubali ɗaya da rabin farko na Zcash, wanda ya rage ladar tubalin bayanai daga 6.25 zuwa 3.125 ZEC.
- Ta kawo ƙarshen ladar waɗanda suka kafa ta, ta kuma kafa Asusun Ci Gaba na Zcash: kashi 20% na kowace ladar tubalin bayanai na tsawon shekaru huɗu, har zuwa rabin na biyu a 2024 (manufar ZIP 1014; tsarin ZIP 207/214).
- An raba kashi 20% na asusun: kashi 35% ga Bootstrap (Electric Coin Company), kashi 25% ga Zcash Foundation, da kashi 40% ga Manyan Tallafi — waɗanda daga baya aka kira Zcash Community Grants.
- Ta rufe pool na Sprout daga shigar sabon ƙima (ZIP 211): ba za a iya saka sabon kuɗi ba, amma ana iya ci gaba da cire kuɗi.
- An haɗa ZIPs biyu na fasaha: ZIP 212 (sirrin wucin gadi na Sapling da aka samo daga rubutaccen bayanin Kimar kudi ta sirri) da ZIP 215 (ƙa'idojin tantance Ed25519 da aka fayyace).

## Babban Bayani

Zcash na tallafa wa ci gabanta da kanta daga ladar tubalin bayanai, domin babu kamfani a bayanta. Ladar waɗanda suka kafa ta ta biya kuɗin farkon shekarunta, kuma an tsara ta ƙare a rabin farko. Don haka dole ne a samar da madadinta kafin wannan wa'adin. Canopy ita ce wannan madadi: ZIP 207 ya gabatar da tsarin rarraba kuɗi na gama-gari, wanda ke tura wani ɓangare na tallafin tubalin bayanai zuwa ga adireshoshin karbar kudi da aka ayyana, kuma ZIP 214 ya tsara takamaiman ƙa'idoji da adireshoshin Asusun Ci Gaba. Idan aka auna da dukan ladar maimakon asusun kaɗai, rabon ya zama 7% ECC, 5% Zcash Foundation, da 8% ga Manyan Tallafi — lambobi iri ɗaya ne da aka bayyana ta hanyoyi biyu.

Canopy ta kuma fara dakatar da amfani da Sprout, pool mafi tsufa mai kariya ta sirri na Zcash: daga lokacin fara aiki, dole ne filin vpub_old na kowace JoinSplit ya zama sifili, don haka ƙima za ta iya fita daga Sprout amma ba za ta sake shiga ba.

## Misalin kwatanci

Canopy kamar lokacin da lokacin da wanda ya kafa kamfani ke karɓar albashi ya ƙare, kundin tsarin mulki kuma ya fara aiki ne: daga wannan tubalin bayanai, an ware kashi 20% na ladan block ɗaya da network ke ƙirƙira don kula da shi, sannan a raba su tsakanin sassa uku da kashi 35/25/40. A lokaci guda, an rufe tsohon ma'ajiyar kaya (Sprout) ga sababbin kayayyaki — kowa na iya karɓar kayansa, amma ba a ƙara saka sabbi.

## Cikakken Bayani

An tabbatar da tsarin rarraba kuɗi ta yarjejeniyar nodes, ba ta hanyar amana ba: nodes suna ƙin tubalin bayanai idan coinbase dinsa bai biya waɗanda aka ayyana karɓa kaso da aka ƙayyade ba. An tsara Canopy ta fara aiki a tubalin bayanai na rabin farko, domin masu hakar ma'adinan crypto su ga an rage ladarsu da rabi a daidai lokacin da wani sabon kaso na ƙaramin ladar ya fara zuwa ga ci gaba. ZIP 212 ya sauya yadda ake samo sirrin wucin gadi na Sapling (daga rubutaccen bayanin Kimar kudi ta sirri), kuma ZIP 215 ya fayyace ƙa'idojin karɓar Ed25519, don haka duk node su tantance tabbaci iri ɗaya — ƙananan sauye-sauye da suka kawar da nau'o'in rashin tabbas da yawa a yarjejeniyar nodes.

## Kurakurai da ake yawan yi

- **Zaton cewa Canopy shi ne rabin ladar da kansa.** Sun fara aiki a tubalin bayanai ɗaya, amma sauye-sauye ne daban-daban: ZIP 251 (Canopy) da jadawalin bayar da kuɗi.
- **Fahimtar kashi 20% a matsayin kuɗin da aka cire daga sabon rabon masu hakar ma'adinan crypto.** Masu hakar ma'adinan crypto sun riƙe kashi 80%; asusun yana karɓar kashi 20% na ladar tubalin bayanai.
- **Zaton cewa an daskare ko lalata kuɗin Sprout.** Ana iya ci gaba da cire kuɗi — sabon ajiya kaɗai aka dakatar.
- **Ɗaukar “35/25/40 na asusun” da “7/5/8 na ladar” a matsayin rabon kuɗi daban-daban.** Lambobi iri ɗaya ne da aka auna bisa tushen kuɗi daban-daban.
- **Kiran Canopy sabunta ilimin ɓoye bayanai.** Ya fi mayar da hankali kan tsarin tafiyar da mulki da manufofin kuɗi; ƙananan gyare-gyare ne kawai aka yi a ZIPs na fasaha.


## Ƙamus

| Kalma | Ma'anarta a sauƙaƙe |
|---|---|
| Founders reward | Tsarin tallafi na asali da ya biya kuɗin ci gaban farkon Zcash, wanda aka tsara ya ƙare a rabin farko |
| Development Fund | Kashi 20 cikin ɗari na kowace ladar tubalin bayanai da Canopy ta karkatar zuwa ci gaba, wanda zai gudana har zuwa rabin na biyu |
| Block reward (subsidy) | Sabon ZEC da ake ƙirƙira da biya a duk lokacin da aka haƙo tubalin bayanai |
| Halving | Lokacin da aka tsara za a rage ladar tubalin bayanai da rabi |
| Funding stream | Tsarin yarjejeniyar nodes (ZIP 207) da ke tura wani ɓangare na tallafin tubalin bayanai zuwa ga adireshoshin karbar kudi da aka ayyana |
| Sprout pool | Pool na farko mai kariya ta sirri na Zcash, wanda Canopy ta daina karɓar sabon ƙima a cikinsa |

## Tambayoyi da Amsoshi

Shin Canopy na sauya ZEC ko sirrin kuɗina? A'a. Canopy ya shafi yadda ake samun kuɗin ci gaba da kuma wasu ƙa'idojin fasaha. Ba ya shafar kuɗin da ke cikin asusunku ko mu'amalar kudi masu kariya ta sirri.

Shin Canopy ta rage ladar tubalin bayanai? Canopy ta fara aiki a tubalin bayanai ɗaya da rabin farko na Zcash, wanda ya rage ladar daga 6.25 ZEC zuwa 3.125 ZEC. Rabin ladar yana cikin manufofin kuɗi na Zcash. Aikin Canopy shi ne yanke shawarar yadda za a yi amfani da wani kaso na wannan ƙaramin ladar.

Menene aikin Asusun Ci Gaba? Yana tallafa wa mutanen da ke gina Zcash. Kuɗin na zuwa ga Electric Coin Company (ta hanyar Aikin Bootstrap), Zcash Foundation, da Manyan Tallafi, waɗanda ke tallafa wa ayyuka masu zaman kansu.

Zan iya ci gaba da amfani da kuɗin da ke cikin pool na Sprout? Eh. Za ku iya ci gaba da cire kuɗin da ke cikin Sprout. Ba za ku iya ƙara sabon ƙima a cikinsa ba bayan Canopy.

Asusun Ci Gaba na dindindin ne? A'a. An tsara shi ya yi aiki na tsawon shekaru huɗu, daga rabin farko a Nuwamba 2020 har zuwa rabin na biyu a 2024, domin al'umma ta ga yadda yake aiki kafin ta sake nazarinsa.

Yaya Canopy yake da alaƙa da NU6 da NU6.1? Canopy ta tsara rabon tallafi gida uku da tsarin rarraba kuɗi. Sabuntawa na baya, ciki har da NU6 da NU6.1, sun sake nazari tare da sauya fasalin Asusun Ci Gaba da aka gina bisa wannan tushe.

## Gwada fahimtarku

Canopy ta fara aiki a daidai tubalin bayanai ɗaya da rabin farko na Zcash. Me ya sa aka zaɓi wannan lokaci, kuma me zai faru da tallafin ci gaba idan babu Canopy?

<details>
<summary>Amsa</summary>

An tsara ladar waɗanda suka kafa ta ta asali ta ƙare a rabin farko. Idan babu Canopy, duk ƙaramin ladar tubalin bayanai bayan rabin farko zai je ga masu hakar ma'adinan crypto, ba tare da tallafin ci gaba a matakin yarjejeniya ba. Canopy ta maye gurbin ladar waɗanda suka kafa ta da Asusun Ci Gaba a daidai wannan tubalin bayanai, don haka tallafi ya ci gaba ba tare da katsewa ba.
</details>

### Albarkatu

[ZIP 251: Tura Sabunta Dokokin Canopy](https://zips.z.cash/zip-0251)

[ZIP 1014: Kafa Asusun Ci Gaba don ECC, ZF da Manyan Tallafi](https://zips.z.cash/zip-1014)

[ZIP 207: Tsarin Rarraba Kuɗi](https://zips.z.cash/zip-0207)

[ZIP 214: Ƙa'idojin Yarjejeniyar nodes na Asusun Ci Gaba na Zcash](https://zips.z.cash/zip-0214)

[ZIP 211: Dakatar da Ƙara Sabon Ƙima a Pool ɗin Ƙimar Sprout](https://zips.z.cash/zip-0211)

[Canopy Sabunta Dokoki](https://z.cash/upgrade/canopy/)

### Duba kuma

[Zcash Sabuntawa na Dokokin Zcash](../start-here/network-upgrades)

[Asusun Ci Gaba](../start-here/development-fund)

[Zcash Manufofin Kuɗi](../start-here/zcash-monetary-policy)

[Rukunin ZEC masu kariya ta sirri](../using-zcash/shielded-pools)

[NU6.1](../zcash-tech/nu6-1)

[Zcash Tsarin Tafiyar da Mulki](../zcash-community/zcash-governance)

---

## Shafuka Masu Alaƙa

- [Sprout](./Sprout.md) — pool Canopy da aka rufe don hana sabbin ajiya
- [Heartwood](./Heartwood.md) — sabuntawar da ta gabata a jerin
- [NU5](./NU5.md) — sabuntawa ta gaba, wadda aka ƙaddamar da Orchard
- [NU6.1](./NU6_1.md) — sabuwar gyaran tsarin tallafin ci gaba kai tsaye


Jerin: [Fihirisar Sabuntawa na Dokokin Zcash](../start-here/network-upgrades) · Na baya: [Heartwood](../zcash-tech/heartwood) · Na gaba: [NU5](../zcash-tech/nu5)
