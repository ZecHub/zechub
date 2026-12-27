<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST_Escrow.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara Shafi"/>
</a>

# FROST Escrow na 2-of-3

Escrow yana ba mutane biyu da ba su amince da juna ba damar yin ciniki: Ana kulle kuɗin mai saye har sai an kammala yarjejeniyar, sannan wani ɓangare na uku mai zaman kansa yana warware rikice-rikice. Da [FROST](FROST.md), wannan yana aiki a kan Zcash kamar mu'amalar kudi mai kariya ta sirri ta yau da kullum.

## Tsarin

Mai saye, mai siyarwa da mai sulhu suna ƙirƙirar rukuni na FROST mai ƙa'idar 2 daga cikin 3. Kowannensu yana riƙe da kaso ɗaya na mabuɗin da ke ba da izinin kashe kuɗi; babu wanda ke riƙe da mabuɗin gaba ɗaya. Adireshin karɓar kuɗin rukunin adireshin karɓar kuɗi ne na yau da kullum Mai kariya ta sirri, kuma sabbin kuɗin da aka aika zuwa gare shi suna shiga cikin [Ironwood](Ironwood.md) pool, wanda yake aiki tun NU6.3. Orchard pool ba ya sake karɓar sabon ƙima ([ZIP 258](https://zips.z.cash/zip-0258)). Mai saye yana biyan kuɗi zuwa adireshin karɓar kuɗin daga wallet da ke tallafa wa Ironwood.

FROST yana raba maɓallin izinin kashe kuɗi kaɗai ([ZIP 312](https://zips.z.cash/zip-0312)). Sauran sassan maɓallan da ke bayan adireshin, `nk` da `rivk`, ba a raba su. [ZIP 2005](https://zips.z.cash/zip-2005) yana sa ƙungiyar ta amince a ɓoye kan sirri `sk`, sannan ta samo su daga gare shi, wanda kuma ke kiyaye hanyar dawo da kuɗi ta quantum ta Ironwood. Saboda haka, kowane mamba, har da mai yanke hukunci, yana riƙe da cikakken viewing key na escrow ɗin.

Ku yi amfani da sabuwar ƙungiya da adireshi ga kowace yarjejeniya, don haka rabo da viewing key ɗinsa za su bayyana ko su motsa yarjejeniya guda ɗaya kawai.

## Hanyoyi uku na biyan kuɗi

| Hali | Waɗanda suka sa hannu | Sakamako |
|---|---|---|
| Yarjejeniya ta tafi daidai | mai saye + mai sayarwa | an biya mai sayarwa; ba sai mai yanke hukunci ya sa hannu ba |
| Rikici, mai sayarwa bai kawo kaya ba | mai saye + mai yanke hukunci | an mayar wa mai saye kuɗinsa |
| Rikici, an tabbatar da isarwa | mai sayarwa + mai yanke hukunci | an biya mai sayarwa |

Babu wani ɓangare guda da zai iya motsa kuɗin shi kaɗai, har da mai yanke hukunci.

## Abin da kowane ɓangare yake gani

- **Mai saye da mai sayarwa:** Tare da cikakken viewing key na escrow, suna ganin ajiya, duk wani sakon sirri da ke tare da ita, ma'auni da kuɗin da aka biya. Haka kuma mu'amalar kudi (PCZT) da aka nemi su sa wa hannu.
- **Mai yanke hukunci:** Yana ganin irin wannan. Viewing key ɗinsa yana nuna ajiya, duk wani sakon sirri, ma'auni da kuɗin da aka biya, ko da babu rikici. A lokacin rikici yana kuma ganin shaidar da ɓangarorin suka zaɓa su aika. Ba ya ganin komai game da sauran kuɗin ɓangarorin, domin adireshin escrow sabo ne kuma ana amfani da shi ga yarjejeniya guda ɗaya kawai.
- **Chain:** Ajiya guda mai kariya ta sirri da biyan kuɗi guda mai kariya ta sirri. Tabbacin dijital na FROST yana aiki a matsayin sa hannun izinin kashe kuɗi na mai sa hannu guda ɗaya na yau da kullum, don haka chain ba ya nuna cewa escrow ne ko kuma an yi rikici. Idan mai saye ya biya daga kuɗaɗen Orchard, adadin da ya shiga Ironwood a bayyane yake ga jama'a ([ZIP 318](https://zips.z.cash/zip-0318), daftari; [ZecHub: Ironwood](Ironwood.md)).

## Lokacin da mai yanke hukunci ya sa hannu

Sai bayan an samu rikici, kuma ga biyan kuɗin da ya yanke hukunci a kansa kawai. Kafin ya saki rabonsa, mai sa hannu mai taka-tsantsan yana duba mu'amalar da kanta, ba hash ɗin da aka nemi ya sa wa hannu kaɗai ba:

1. Yana sake ƙididdige sighash daga PCZT kuma ta sanya hannu kan wannan hash ɗin kawai. ZIP 312 na buƙatar masu sanya hannu su tabbatar da cewa hash ɗin ya yi daidai da mu'amalar kuɗin.
2. Adireshin da aka amince da shi yana karɓar daidai adadin da aka amince da shi.
3. Kudin sarrafa mu'amalar shi ne kudin sarrafa mu'amalar [ZIP 317](https://zips.z.cash/zip-0317) na yau da kullum na wannan mu'amalar kuɗin.
4. Kowace Kimar kudi ta sirri da aka kashe tana cikin adireshin ajiyar kuɗi.
5. Babu wasu kuɗaɗen da aka tura, sai canjin kuɗi da aka mayar zuwa adireshin ajiyar kuɗi.
6. Mu'amalar kuɗin tana da tsayin ƙarewa, don haka mu'amalar kuɗin da aka sa wa hannu amma ba a taɓa haƙa ta ba tana daina aiki.

Yana ƙin duk wani abu dabam. Zcash Foundation's `frost-client` yana nuna wa mai sa hannu saƙon da aka ɓoye da hex kawai domin ya amince da shi ([source](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/frost-client/src/participant/comms/http.rs#L313-L327)), don haka waɗannan binciken suna buƙatar kayan aiki da ke karanta PCZT.

A matsayin zaɓi, mai yanke hukunci zai iya sa hannu kan hukuncinsa (wa zai karɓi kuɗi, nawa, da dalilin) ya aika shi ga mai saye da mai sayarwa kaɗai. Idan sakon sirri na biyan kuɗin ya ƙunshi hash na hukuncin, wanda ya yi nasara zai iya danganta hukuncin da mu'amalar daga baya. Ba a wallafa hukuncin a matsayin tsohuwar hanya ba, domin wallafa shi a fili zai nuna cewa an yi rikici.

## Iyakokin da ya kamata a sani

- **Haɗa baki:** Duk masu sa hannu biyu za su iya aika kuɗin zuwa ko'ina. Mai yanke hukunci tare da ɗaya daga cikin ɓangarorin na iya cutar da ɗayan. Ku zaɓi mai yanke hukunci da ke da abin da zai rasa, sannan ku rage girman yarjejeniya bisa wannan amincewa.
- **Ƙirƙirar maɓalli:** Ku yi amfani da ƙirƙirar maɓalli ta rarraba (DKG) idan zai yiwu. Idan akwai amintaccen mai rarrabawa, shi yana ganin dukkan rabon maɓallan.
- **Samuwar masu sa hannu:** Idan ɓangarori biyu sun ɓace, kuɗin sun makale. Kimar kudi ta sirri ba su da rubutun umarni, saboda haka babu mayarwa ta timelock, kamar …bayan tubalin bayanai N mai saye kaɗai zai iya kashe kuɗin…. Tsayin karewar mu'amala ([ZIP 203](https://zips.z.cash/zip-0203)) yana sa mu'amalar da ba a haƙa ba ta zama marar inganci bayan wannan tsayin kawai; ba ya taɓa mayar da kuɗi. Lock time ma ba ya taimakawa: yana aiki ne ta lambobin sequence na bayanan shigarwa na bayyane ga jama'a, don haka mu'amala marar bayanan shigarwa na bayyane ga jama'a ta kammala ce ko da menene lock time ɗinta (duba `IsFinalTx` a cikin [zcashd](https://github.com/zcash/zcash/blob/558f686599586f55def3db86955d74d3be44605e/src/main.cpp#L770-L780) da `Transaction::lock_time` a cikin [Zebra](https://github.com/ZcashFoundation/zebra/blob/58c61ad3d97d9a3f31a6201a848ec58e3e9cf1d9/zebra-chain/src/transaction.rs#L133-L152)).
- **Ajiyayyun kwafi:** Kowane ɓangare yana ajiye kwafin rabon maɓallinsa, kunshin maɓallin jama'a na ƙungiyar, da kayan viewing key: `sk` a ƙarƙashin ZIP 2005, ko kuma aƙalla cikakken viewing key (`ak`, `nk`, `rivk`). Kunshin maɓallin jama'a yana riƙe da maɓallin ƙungiya da rabon tabbatarwa na masu sa hannu kawai. Ba za a iya sake gina `nk` da `rivk` daga gare shi ba, kuma ba tare da su ba babu wanda zai iya nemo ko kashe Kimar kudi ta sirri na escrow. Cikakken viewing key ya isa a nemo da kashe Kimar kudi ta sirri a yau, amma ba ya kiyaye hanyar dawo da kuɗi ta quantum ta ZIP 2005, wadda ke buƙatar `sk` (ko `qsk`). Idan viewing key ya fito daga `zcash-sign` (kamar a cikin demo na predgeAI da ke ƙasa), ba za a iya sake ƙididdige shi daga maɓallin ƙungiya ba, don haka ku ajiye kwafinsa. Gyaran rabon maɓalli fasali ne na ɗakunan karatu na Zcash Foundation na FROST, ba na kayan aikin layin umarni ba: `frost-core` yana da [repair protocol](https://docs.rs/frost-core/latest/frost_core/keys/repairable/index.html) wanda masu sa hannu biyu ke taimaka wa na uku ya sake gina rabon da ya ɓace, kuma ciphersuite na RedPallas a cikin `reddsa` da kayan aikin ke amfani da shi yana ba da wannan fasalin ([`repairable`](https://github.com/ZcashFoundation/reddsa/blob/ed49e9ca0699a6450f6d4a9fe62ff168f5ea1ead/src/frost/redpallas/keys/repairable.rs)). `frost-client` da `zcash-sign` ba su da umarninsa. Rasa rabo biyu yana nufin rasa kuɗin.

## Aiwatarwa

- **[Zcash Foundation FROST kayan aiki](https://github.com/ZcashFoundation/frost-tools)** (MIT ko Apache-2.0): Kayan aikin layin umarni na gwaji: `frost-client` don ƙirƙirar maɓalli da sa hannu, `frostd` don isar da saƙonni tsakanin mahalarta, da `zcash-sign` don ƙara tabbacin dijital na FROST zuwa ga Orchard ko Ironwood PCZT. An ƙara sa hannun Ironwood (v6) a cikin [frost-tools#593](https://github.com/ZcashFoundation/frost-tools/pull/593). A kan hanyar sadarwa da NU7 ke aiki a kanta, kamar testnet na yau, `zcash-sign` daga `main` ([53df99c](https://github.com/ZcashFoundation/frost-tools/commit/53df99c2bd61f7cb60a0d1f634822a76be3799cf)) ba zai iya sa hannu ba: abubuwan da aka daidaita a cikin dependencies ɗinsa ba su san lambar reshen yarjejeniyar NU7 ba ([frost-tools#614](https://github.com/ZcashFoundation/frost-tools/issues/614)). Demo na predgeAI da ke ƙasa yana sa hannu a testnet da wannan commit tare da [local patch](https://github.com/predgeAI/zcash-escrow/blob/21584577a61b7a23377f4e744059e265f69bcb43/scripts/zcash-sign-nu7.patch) wanda ke ɗaukaka shi zuwa ga revision na librustzcash da `zcash-devtool` ke amfani da shi (`eb38d7a`). `sign` kaɗai yake aiki a wannan ginin, don haka maɓallansa har yanzu suna fitowa daga `zcash-sign` marar wannan gyara. Lura: Ƙirƙirar maɓalli na yanzu ta `zcash-sign` ba ta samar da maɓallan ZIP 2005 (`use_qsk`), don haka Kimar kudi ta sirri da aka karɓa da waɗannan maɓallan suna rasa hanyar dawo da kuɗi ta quantum: Yana gina viewing key da constructor na Orchard [`from_sk_ak_incompatible_with_quantum_recoverability_and_will_be_removed`](https://github.com/ZcashFoundation/frost-tools/blob/53df99c2bd61f7cb60a0d1f634822a76be3799cf/zcash-sign/src/generate.rs#L22) (duba [frost-tools#591](https://github.com/ZcashFoundation/frost-tools/issues/591)).
- **[frost-zec](https://github.com/OpenPGP-Wallet/frost-zec)** (MIT): Samfurin gwaji na mai sa hannu FROST 2-of-3 don Ironwood mai maɓallan ZIP 2005 da mai sa hannun tare da shi wanda ke bincika PCZT da kanta. Ya ƙunshi [draft QR protocol spec](https://github.com/OpenPGP-Wallet/frost-zec/blob/master/docs/spec.md) (an fara a [58eb440](https://github.com/OpenPGP-Wallet/frost-zec/commit/58eb44051cdf367f3368cb43642cb71aebcecfd7)) da [tamper cases](https://github.com/OpenPGP-Wallet/frost-zec/tree/master/vectors/tamper) (an ƙara a [8365924](https://github.com/OpenPGP-Wallet/frost-zec/commit/8365924fc23074f2aa8b05f60dde5b1af04fb9e9)): Tsarin daftari da sauran masu sa hannu tare za su iya amfani da shi don gwada ko suna ƙin PCZT da aka yi wa katsalandan. Ya zuwa yanzu an haɗa shari'un gwajin nasa na frost-zec kaɗai. Samfurin gwaji: Ana adana rabon maɓallan da `sk` ba tare da ɓoyewa ba, don haka a yi amfani da ƙananan kuɗi kawai. Bayyanawa: Khadim ne ya rubuta kuma yake kula da frost-zec (OpenPGP-Wallet). Predge, wanda ke gudanar da demo na predgeAI da ke ƙasa, ba shi ne marubucin ba; marubucin ya lissafta Predge a matsayin mai kula da shari'un gwajin katsalandan ([frost-zec#7](https://github.com/OpenPGP-Wallet/frost-zec/issues/7)), kuma Predge yana shirya musu shari'a guda.
- **[predgeAI/zcash-escrow](https://github.com/predgeAI/zcash-escrow)** (MIT): Demo na testnet mai amintaccen mai rarrabawa na wannan escrow na 2-of-3 mai sa hannun hukuncin mai yanke hukunci da jigilar saƙonni ta gwaji. Predge ne ke tafiyar da mai yanke hukunci a demo ɗin. Ba don kuɗi na gaske ba.

## Karin karatu

- [ZecHub: FROST](FROST.md)
- [ZecHub: FROST & Threshold Custody](FROST_Threshold_Custody.md)
- [ZecHub: Ironwood](Ironwood.md)
- [ZIP 312: FROST don Multisignature na Izinin Kashe Kuɗi](https://zips.z.cash/zip-0312)
- [ZIP 2005: Ironwood Dawowar Kuɗi ta Quantum](https://zips.z.cash/zip-2005) (sashe …Amfani da FROST…)
- [Zcash Foundation FROST littafi: Zcash cikakkun bayanan fasaha](https://frost.zfnd.org/zcash/technical-details.html)
