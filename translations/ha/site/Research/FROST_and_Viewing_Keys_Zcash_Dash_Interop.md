# FROST & Viewing Keys: Zcash/Dash Takaitaccen Binciken Haɗin Kai

*An shirya wa ZecHub · An sabunta 27 Satumba 2026 · An kawo tushe ga dukkan iƙirari a cikin rubutu*

## Taƙaitaccen bayani

ZecHub ya yi wannan tambayar bayan ƙara DASH masu kariya ta sirri a matsayin zaɓin gudummawar wiki: Shin viewing keys irin na Zcash, ko sa hannun threshold na FROST, za su iya dacewa da Dash?

Binciken ya sake tsara tambayar. Ba a buɗe tambayar viewing keys ba — Dash ta ƙaddamar da pool ɗin kariya ta sirri na [Zcash Orchard a cikin chain ɗinta na Evolution](https://www.dash.org/news/shielded-transactions-are-live-on-the-dash-evolution-mainnet/), kuma tsarin maɓallan Orchard ya ƙunshi viewing keys tun daga ƙirarsa. Taswirar ci gaban Dash ta kanta ta [](https://www.dash.org/roadmap/) ta tanade su don bayyana bayanai ga masu binciken kuɗi da bin ƙa'idar Travel Rule. An riga an aiwatar da wannan ɓangaren, ba zato ba ne.

**FROST shi ne ainihin inda gibin yake.** Dash tuni yana amfani da sa hannun BLS na masu riƙe hannun jari da yawa ta hanyar [Long-Living Masternode Quorums](https://docs.dash.org/projects/core/en/stable/docs/guide/dash-features-masternode-quorums.html), amma waɗannan suna hidima ga yarjejeniyar nodes ta matakin hanyar sadarwa — ChainLocks da InstantSend. [ZIP 312](https://zips.z.cash/zip-0312) yana nufin wani abu dabam: izinin kashe kuɗi na masu riƙe maɓallai da yawa a kan asusu guda mai kariya ta sirri da ƙaramin rukuni na mutane ke riƙe da maɓallansa. Ba za a iya amfani da ɗaya a madadin ɗayan ba. Kuma da yake ZIP 312 har yanzu **Draft** ne, babu wani aiwatarwa na misali a kowane ɗayan blockchain ɗin da za a iya ɗauka a yi amfani da shi, don haka wannan zai zama sabon aiki ko wane ɓangare ne ya gina shi.

---

## Jadawalin lokaci: dalilin da ya sa wannan kwatancen ya bambanta a yanzu

Abubuwa biyu da suka shafi pool masu kariya ta sirri sun faru cikin makonni kaɗan a tsakiyar 2026.

**Zcash ta bar Orchard.** Mai bincike Taylor Hornby ya bayyana raunin da ke cikin circuit na Orchard, wanda za a iya amfani da shi don ƙara yawan kuɗi ba tare da an gano ba. Zcash ta mayar da martani ta hanyar kunna **Ironwood (NU6.3)** a **28 Yuli 2026**, tare da ƙaddamar da sabon pool mai kariya ta sirri da tsarin daidaita kudin shiga da fita don ƙaura.

**Dash ta koma kan Orchard.** Dash ta sanar da shirin a [19 Fabrairu 2026](https://www.dash.org/blog/dash-is-adding-shielded-transactions-to-evolution/) — *…Muna sa ran za mu iya ƙaddamar da musayar kuɗi masu kariya ta sirri nan ba da jimawa ba, idan an kammala binciken tsaro da ƙarin duba lamba…. * Taswirar ci gaban Dash ta [](https://www.dash.org/roadmap/) ta nuna cewa an **kammala Shielded Balances a Yuli 2026** tare da Platform **v4.0** na Dash, kuma Dash ta wallafa […Mu'amalar kudi masu kariya ta sirri suna aiki a mainnet na Dash Evolution…](https://www.dash.org/news/shielded-transactions-are-live-on-the-dash-evolution-mainnet/) a **4 Agusta 2026**.

> **Bayani kan jerin abubuwan da suka faru.** Wasu rahotanni sun sanya kunna mainnet na Dash a 17 Yuli 2026, wanda zai sa ta gabaci Ironwood. Da alama wannan ranar ta samo asali ne daga rahotannin manema labarai game da sanarwar, ba daga kunna tsarin ba. A tushe na Dash da kanta, an kammala fasalin a Yuli kuma aka sanar da cewa yana aiki a 4 Agusta — bayan Ironwood. Chain ɗin biyu sun haɗu cikin makonni kaɗan; ainihin jerin ya danganta da wane mataki aka ƙidaya, kuma wannan taƙaitaccen bincike bai tabbatar da wani jerin ba.

Abu mafi muhimmanci shi ne, Dash ba ta gaji da matsalar ba. Sanarwarsu a sarari take: *…Mun aiwatar da sigar Orchard wadda ba a san tana da matsalar ƙara kuɗi ba. Sigar da ta gabata tana da matsala da za a iya amfani da ita wajen ƙara yawan kuɗin Zcash ba tare da an gano ba…. *

Saboda haka yanzu Dash tana amfani da gyaran fork na ɓangaren cryptography wanda ita kanta Zcash ta ƙaura daga gare shi a matakin asali, yayin da sabon pool na gaba na Zcash (Ironwood) da sabon tsarin izinin kashe kuɗi na gaba (FROST) suka kasance, bi da bi, an ƙaddamar da su kwanan nan kuma har yanzu Draft ne.

---

## Viewing keys: an riga an aiwatar da su, ba gibin bincike ba

Pool mai kariya ta sirri na Dash shi ne [Orchard](https://zips.z.cash/zip-0224), wanda aka gina bisa Halo 2 zk-SNARKs ba tare da buƙatar taron kafa amintattun ma'aunai ba. Tsarin maɓallan Orchard tun da farko ya ƙunshi Full Viewing Keys da Incoming Viewing Keys a matsayin ɓangaren ƙirarsa, ba a matsayin ƙari ba — don haka fasahar ta zo tare da lambar, ba a yi jigilar ta daga wani chain ba.

Taswirar ci gaban Dash ta bayyana manufar kai tsaye:

> *…Ba kamar tsarin sirrin da dole ne a yi amfani da shi ba, wanda ya fuskanci cire su daga dandalan ciniki da ƙalubalen ƙa'idoji, Shielded Balances na ba da damar bayyana zababbun bayanai ta hanyar view keys — hakan yana ba masu amfani da 'yan kasuwa damar raba bayanan mu'amalar kudi da masu binciken kuɗi ko bin buƙatun Travel Rule idan ya zama dole, ba tare da tauye sirrin kudi a amfani na yau da kullum ba…. *

Abubuwa biyu da ya kamata a rubuta:

**Dash tana nuna viewing keys a matsayin amfanin aikace aikace na samarwa wanda ya fi fayyacewa fiye da abin da kayan aikin Zcash suka cimma.** Kayan aikin bayyana biyan kuɗi na Zcash sun kasance na gwaji da zaɓi a yawancin wallet. Dash na ƙaddamar da view keys a matsayin fasalin bin ƙa'idoji mai takamaiman amfanoni, a kan chain da ke ba da tabbatar da kammala ciniki cikin kusan daƙiƙa ɗaya da daidaita wallet cikin kusan daƙiƙa ashirin, bisa sanarwarta.

**Abin da ya rage shi ne bambancewar dacewa, ba ƙarancin fasaha ba.** Ya dace a sa ido kan ko aiwatar da viewing keys na Dash zai ci gaba da dacewa da tsarin viewing key na ZcashOrchard yayin da kowanne chain ke ci gaba da haɓaka shi da kansa. Wannan tambayar sa ido ce, ba aikin bincike ba.

---

## Samar da maɓalli: kwatancen Zcash da Dash

Wannan sashe ya amsa tambayar mai duba kai tsaye. A taƙaice, bishiyoyin maɓallan *kariya ta sirri* kusan iri ɗaya ne saboda lambar iri ɗaya ce — manyan bambance-bambancen suna cikin yadda kowanne chain ke **tushenta** a sararin maɓallan wallet ɗinsa, da kuma abin da ke cikin wannan sararin.

### Zcash

Zcash tana amfani da [ZIP 32, *Shielded Hierarchical Deterministic Wallets*](https://zips.z.cash/zip-0032), wanda matsayinsa **Final** ne. Maimakon saka maɓallan kariya ta sirri cikin bishiyar BIP 32 guda ɗaya, ZIP 32 na ba kowane pool mai kariya ta sirri babban maɓallinsa da nasa hanya:

```
m_Orchard / purpose' / coin_type' / account'
m_Sapling / purpose' / coin_type' / account'
```

An kayyade `purpose` a `32'` (0x80000020) bisa BIP 43, kuma `coin_type` tana bin SLIP 44, inda duk testnet ke raba lambar `1`.

A cikin asusun Orchard, tsarin maɓallan yana tafiya ta hanya guda kawai — kowane mataki na iya samar da duk abin da ke ƙasansa, amma ba abin da ke samansa ba:

| Maɓalli | Abin da zai iya yi | Yana samar da |
|---|---|---|
| Spending key | Kashe Kimar kudi ta sirri | `ask`, `nk`, `rivk` |
| Spend authorizing key (`ask`) | Ba da izinin kashe kuɗi | — |
| Full Viewing Key (`ak`, `nk`, `rivk`) | Duba kuɗaɗen da aka karɓa **da** waɗanda aka aika | IVK, OVK |
| Incoming Viewing Key | Duba kuɗaɗen da aka karɓa kawai | Adireshoshin da aka bambanta |
| Outgoing Viewing Key | Maido da bayanan biyan kuɗin da aka aika | — |
| Diversified address | Karɓa | — |

Orchard ta sauƙaƙa wannan idan aka kwatanta da Sapling: bisa [Orchard Book](https://zcash.github.io/orchard/design/keys.html), an cire maɓallin sirri na nullifier `nsk`, `nk` ya zama field element maimakon wurin kan curve, kuma yanzu ana samar da `ovk` daga cikakken viewing key maimakon a riƙe shi dabam.

A samansa akwai [ZIP 316, *Unified Addresses and Unified Viewing Keys*](https://zips.z.cash/zip-0316) — Revision 0 Active, Revision 1 Withdrawn, Revision 2 Draft — wanda ke haɗa maɓallan kowane pool cikin **Unified Full Viewing Key** (…yana haɗa Items Full Viewing Key da yawa…) da **Unified Incoming Viewing Key**. Bambancin da mai habbaka manhaja na wallet ya kamata ya kiyaye shi: UFVK yana bayyana ayyukan shigowa da fita, UI​VK kuwa na shigowa kawai.

### Dash

Dash tana kafa komai a cikin bishiyar BIP 32 ta al'ada, tare da nau'in kuɗi na SLIP 44 `5'`, sannan ta ƙara hanyoyi biyu na samar da maɓalli nata.

[DIP-0009, *Feature Derivation Paths*](https://docs.dash.org/projects/core/en/stable/docs/dips/dip-0009.html) yana saka matakin **feature** da ke raba sararin maɓallai bisa aikin musamman na kuɗin dijital:

```
m / purpose' / coin_type' / feature' / *
```

inda aka kayyade `purpose` a `9'` (0x80000009), sannan aka kayyade `coin_type` a `5'` (0x80000005). Dalilin da DIP ɗin ya bayar shi ne warewa — *…yana iya zama da amfani a riƙe gaurayen kuɗi a hanyar da ta keɓe daga kuɗin da ba gauraye ba…. *

[DIP-0014, *Extended Key Derivation using 256-bit Unsigned Integers*](https://github.com/dashpay/dips/blob/master/dip-0014.md) ya wuce haka, yana ɗaga iyakar index mai bit 31 ta BIP 32 domin sassan hanya su iya ɗaukar cikakkun ƙimomi masu bit 256. Wannan yana ba da damar hanyoyin da aka samo daga ainihi kamar:

```
m(userA)/9'/5'/15'/0'/(userA's unique id)/(userB's unique id)
```

inda sassan biyu na ƙarshe hash ɗin ainihin mai amfani ne. Zcash ba ta da makamancinsa: ZIP 32 ba ta da tsarin samar da hanyar maɓalli daga asalin wani ɓangare.

### Ainihin bambancin da ke tsakanin su

**Ƙaramin reshen maɓallan kariya ta sirri iri ɗaya ne.** Maɓallan kariya ta sirri na Dash maɓallan Orchard ne, domin pool mai kariya ta sirri na Dash shi ne Orchard. Mai habbaka manhaja na wallet da ke ƙaura tsakanin su yana aiki da tsari iri ɗaya daga spending key zuwa viewing key.

**Tushen ya bambanta.** Zcash tana ware kowane pool mai kariya ta sirri a ƙarƙashin babban maɓallinsa tare da purpose `32'`. Dash tana haɗa fasalin kariya ta sirri cikin bishiya guda ɗaya a ƙarƙashin purpose `9'`, tare da duk sauran fasaloli. Warewar Zcash tana bisa pool ɗin cryptography; ta Dash kuwa bisa fasalin samfur.

**Sararin maɓallan Dash yana ɗauke da wani abu da babu a na Zcash: wani reshen BLS dabam.** Maɓallan masu gudanar da masternode, maɓallan zaɓe da maɓallan quorum da LLMQ ke amfani da su maɓallan BLS ne, ba na dangin Schnorr ba, kuma suna wajen bishiyar BIP 32 da aka bayyana a sama gaba ɗaya. A nan ne ainihin tsarin sa hannun threshold na Dash yake — kuma wannan shi ne dalilin da ya sa ba ya haɗuwa da izinin kashe kuɗi na Orchard, kamar yadda sashe na gaba ya bayyana.

**Samar da maɓalli bisa alaƙar ainihi na Dash kaɗai ne.** Hanyoyin DIP-0014 masu bit 256 suna wanzuwa ne don samar da maɓallan daga dangantakar da ke tsakanin asalin mutane. Wannan ra'ayi ne na Platform na Dash da ba shi da makamanci a Zcash, kuma shi ne mafi bayyanannen misali na yadda tsarin samar da maɓallan biyu suka bambanta bisa niyya, ba bisa kuskure ba.

*Duba Hoto na 1 don ganin yadda tsarin tushen biyun ke haɗuwa a ƙaramin reshe na Orchard.*

---

## FROST: tambayar da har yanzu ba a warware ta ba

Dash tana da ingantaccen tsarin sa hannun threshold da ya dogara da **BLS-based LLMQs** (Long-Living Masternode Quorums), da ake amfani da shi don ChainLocks, InstantSend, da yarjejeniyar validator na Platform na Dash.

[ZIP 312, *FROST don Multisignatures na Izinin Kashe Kuɗi*](https://zips.z.cash/zip-0312), wanda matsayinsa **Draft** ne, yana yin wani abu dabam. Yana raba sa hannun izinin kashe kuɗi da ya dogara da Schnorr, wanda Sapling da Orchard suka riga suka ayyana — **RedJubjub** da **RedPallas**, bi da bi — domin, kamar yadda ZIP ya bayyana, *…masu amfani da sabis na ɓangare na uku da ke raba kula da wallet, ko rukuni na mutane da ke kula da kuɗaɗen haɗin gwiwa…* su iya buƙatar amincewar threshold kamar 2-of-3 kafin a kashe kuɗi. An sanya shi a matsayin ZIP na **Wallet**: yana samar da sa hannu da suka dace da izinin kashe kuɗi na yanzu maimakon canza yarjejeniyar nodes. Ya bar matsayin Coordinator a ciki, wanda ZIP ya ƙi cirewa a sarari, kuma ya tattauna samar da maɓalli ta trusted-dealer da kuma samar da maɓalli a rarrabe.

Bambancin da ya fi muhimmanci, kuma dalilin da ya sa waɗannan ba madadin juna ba ne:

| | BLS na Dash / LLMQ | Zcash FROST (ZIP 312) |
|---|---|---|
| Tsarin sa hannu | BLS | Schnorr — RedJubjub / RedPallas |
| Masu sa hannu | Quorum na masternode | Ƙaramin rukuni na masu riƙe da maɓallan kansu |
| Abin da aka ba da izini | Wani abu na hanyar sadarwa: kulle block, kulle mu'amalar kudi | Kashe kuɗi daga asusun kariya ta sirri guda ɗaya |
| Mataki | Yarjejeniyar nodes | Wallet |
| Sararin maɓalli | Reshen BLS dabam | Maɓallin izinin kashe kuɗi na Orchard/Sapling |
| Matsayi | An aiwatar | Draft, babu aiwatarwa na misali |

Kasancewar Dash tana da sa hannun threshold na BLS **ba ya nufin** tana da FROST, ko kuma tana buƙatarsa. Amma yana nufin injiniyoyin Dash sun riga sun saba da sa hannun threshold, samar da maɓalli a rarrabe da daidaita quorum — ƙwarewa ta gaske da za a iya amfani da ita idan suka zaɓi gina wannan.

*Duba Hoto na 2 don ganin abin da kowanne tsarin ke sa wa hannu a kai.*

### Abin da ake buƙata don FROST a kan fork na Dash Orchard, a matsayin dubawa ta farko

1. **Taron samar da maɓalli da sa hannu na DKG na FROST a kan RedPallas**, tsarin izinin kashe kuɗi na Orchard — sigar Schnorr a kan Pallas curve. Wannan ya bambanta da DKG na BLS da Dash ta riga take amfani da shi don LLMQ, kuma ba za a rage shi zuwa ga wannan ba.
2. **Tallafin wallet da UX don sa hannun mutane da yawa a kan asusun kariya ta sirri guda ɗaya**, wanda ya bambanta da yadda kayan aikin masternode-quorum ke aiki kuma yana buƙatar wani abu makamancin Coordinator.
3. **Yanke shawarar matakin da za a aiwatar da shi.** Mai yiwuwa matakin wallet kaɗai ne, tun da an tsara ZIP 312 a matsayin tsarin wallet bisa ginshiƙan da ake da su maimakon canjin yarjejeniyar nodes — amma yana buƙatar tabbatarwa bisa takamaiman fork na Dash Orchard, ba zato daga iyakar aikin Zcash ba.

---

## Shawara

**Viewing keys — a rubuta bayani, kada a yi bincike.** An riga an ƙaddamar da fasahar a kan chain ɗin biyu. Ƙaramin bayani a wiki da ke nuna cewa pool mai kariya ta sirri na Dash yana da view keys, tare da mahaɗi zuwa taswirar ci gaban Dash, zai hana masu karatun ZecHub ɗauka cewa har yanzu zato ne. A sa ido kan dacewar tsarin waya yayin da chain ɗin biyu ke ci gaba.

**FROST — babbar dama ce, amma tana jiran aikin farko ya ci gaba.** Ya dogara da ZIP 312 ta kai ga aiwatarwa na misali, ko kuma Dash ta zaɓi gina shi a lokaci guda. ZecHub ba za ta iya hanzarta shi kai tsaye ba.

**Mataki mafi amfani na gaba shi ne tattaunawa, ba ƙarin bincike na tebur ba.** Za a iya samun mutanen da za su gina wannan. Shielded Labs ce ke jagorantar ZIP 312; ƙungiyar injiniyoyin Dash ta riga ta nuna goyon baya ga ra'ayin …aro daga Zcash… game da haɗin Orchard. Zaren tattaunawa tsakanin al'ummomin biyu zai fito da ƙarin bayani fiye da wani zagaye na karatu, kuma wannan taƙaitaccen bincike ya kai iyakar abin da za a iya tabbatarwa daga majiyoyin jama'a.

---

## Hotuna

**Hoto na 1 — Tushen samar da maɓalli: Zcash ZIP 32 da DIP-0009/0014 na Dash, suna haɗuwa a ƙaramin reshen Orchard da suke rabawa.**
`assets/Zcash_Dash_Key_Derivation.svg`

**Hoto na 2 — Abin da kowane tsarin threshold ke sa wa hannu a kai: quorum na masternode da ke tabbatar da wani abu na hanyar sadarwa, idan aka kwatanta da rukunin masu riƙe da maɓallan da ke ba da izinin kashe kuɗi guda ɗaya mai kariya ta sirri.**
`assets/FROST_vs_BLS_LLMQ.svg`

---

## Majiyoyi

**Zcash — yarjejeniyar nodes**
- [ZIP 32: Shielded Hierarchical Deterministic Wallets](https://zips.z.cash/zip-0032) — matsayi Final
- [ZIP 224: Orchard Shielded Protocol](https://zips.z.cash/zip-0224)
- [ZIP 312: FROST don Multisignatures na Izinin Kashe Kuɗi](https://zips.z.cash/zip-0312) — matsayi Draft
- [ZIP 316: Unified Addresses and Unified Viewing Keys](https://zips.z.cash/zip-0316)
- [The Orchard Book — maɓallai da adireshoshin](https://zcash.github.io/orchard/design/keys.html)
- [Zcash Protocol Specification](https://zips.z.cash/protocol/protocol.pdf) — sassan maɓalli, §5.6.4

**Dash — yarjejeniyar nodes da sanarwa**
- [Shielded transactions are live on the Dash Evolution mainnet](https://www.dash.org/news/shielded-transactions-are-live-on-the-dash-evolution-mainnet/) — 4 Agusta 2026
- [Dash Is Adding Shielded Transactions to Evolution](https://www.dash.org/blog/dash-is-adding-shielded-transactions-to-evolution/) — 19 Fabrairu 2026
- [Dash Roadmap](https://www.dash.org/roadmap/) — Shielded Balances, an kammala Yuli 2026, Platform v4.0; an sabunta 12 Satumba 2026
- [DIP-0009: Feature Derivation Paths](https://docs.dash.org/projects/core/en/stable/docs/dips/dip-0009.html)
- [DIP-0014: Extended Key Derivation using 256-bit Unsigned Integers](https://github.com/dashpay/dips/blob/master/dip-0014.md)
- [Dash Takardun Core — Masternode Quorums (LLMQ)](https://docs.dash.org/projects/core/en/stable/docs/guide/dash-features-masternode-quorums.html)
- [dashpay/dips repository](https://github.com/dashpay/dips)

**Rahotannin da aka fitar a lokacin**
- [Dash ta ƙaddamar da fasahar ZcashOrchard a cikin sabunta sirrin kudi](https://www.cryptopolitan.com/dash-launch-zcash-orchard-technology/) — Cryptopolitan
- [Dash Ta kawo ZcashOrchard sirrin kudi zuwa Evolution Chain don mu'amalar kudi masu kariya ta sirri](https://hackernoon.com/dash-brings-zcash-orchard-privacy-to-evolution-chain-for-shielded-transactions) — HackerNoon

*An duba majiyoyi 27 Satumba 2026. Dash Platform da ZIP 312 suna ci gaba da sauyawa; ya kamata a sake tabbatar da hotuna da matsayoyi kafin sake wallafawa.*
