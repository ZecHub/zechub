<a href="https://github.com/zechub/zechub/edit/main/site/Zcash_Tech/FROST.md" target="_blank">
  <img src="https://img.shields.io/badge/Edit-blue" alt="Gyara shafi"/>
</a>

# FROST

FROST yana ba wa rukunin mutane damar raba ikon sarrafa maɓalli guda ɗaya. Kowane mutum yana riƙe da wani ɓangare, kuma dole ne adadin da aka kayyade daga cikinsu (misali, kowane 3 daga cikin 5) su haɗa kai don samar da tabbaci. Sakamakon shi ne tabbacin dijital guda ɗaya na yau da kullum, don haka babu wanda ke sa ido kan hanyar sadarwa da zai iya gane cewa mutane fiye da ɗaya ne suka shiga.

## A taƙaice

| | |
|---|---|
| **Cikakken suna** | Schnorr masu sassauci, ingantattu da zagaye da kuma na ƙofa |
| **Wanda ya ƙirƙira shi** | Chelsea Komlo (Jami'ar Waterloo, Zcash Foundation) da Ian Goldberg (Jami'ar Waterloo) |
| **Menene shi** | Tsarin tabbacin dijital na ƙofa da ƙirƙirar maɓalli a rarrabe (distributed key generation, DKG) |
| **Zagaye** | Samar da tabbaci a zagaye 2, ko zagaye guda ɗaya tare da matakin shirye-shirye tun da wuri |
| **Sakamako** | Tabbacin dijital guda ɗaya na Schnorr, don haka mu'amalar kudi tana kama da ta yau da kullum |
| **Ma'auni** | [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html), Yuni 2024 |
| **A cikin Zcash** | Raba ikon sarrafa kuɗin da aka ɓoye masu kariya ta sirri (shielded) ZEC, don ajiyar kuɗi, amana, ayyukan da ba na ajiyar da kamfani ke kula da ita ba, da Zcash kadarorin Zcash masu kariya ta sirri (ZSA) |

## Bayani kan baya: tabbacin dijital na Schnorr

Tabbacin dijital na Schnorr yana ƙunshe da algorithms guda uku: `KeyGen`, `Sign` da `Verify`. Babban amfaninsu a nan shi ne, idan maɓallai da dama suka samar da tabbaci kan saƙo guda, ana iya haɗa tabbatattun zuwa guda ɗaya. Wannan na iya rage girman biyan kuɗi na multisig da sauran mu'amalolin kudi na ɓangarori da dama sosai.

## Abin da FROST ke ƙarawa

FROST sigar ƙofa ce ta tsarin Schnorr. A tsarin ƙofa, dole ne adadin da aka kayyade na masu samar da tabbaci, waɗanda kowannensu ke riƙe da rabon maɓalli na sirri guda ɗaya, su haɗa kai don samar da tabbaci. Haɗin kai yana buƙatar zagayen sadarwa na hanyar sadarwa, wanda ke kawo cikas idan ana riƙe rabon maɓallan a na'urori masu iyakantaccen ƙarfi ko kuma hanyar sadarwa ba ta da tabbas. FROST yana rage wannan kuɗin:

- **Ƙananan zagaye.** Yana aiki a matsayin tsarin zagaye 2, ko kuma zagayen samar da tabbaci guda ɗaya bayan matakin shirye-shirye tun da wuri.
- **Samar da tabbaci a layi daya.** Ana iya gudanar da ayyukan samar da tabbaci marasa iyaka a lokaci guda cikin aminci, saboda wata dabara da ke kuma karewa daga hare-haren ƙirƙirar tabbaci na bogi.
- **Magance rashin bin ƙa'ida.** Tsarin na iya katsewa idan mahalarta ya aikata ba daidai ba, sannan a gano wannan mahalarcin kuma a cire shi daga ayyukan gaba.
- **Tabbataccen tsaro.** [Takardar binciken](https://eprint.iacr.org/2020/852.pdf#page=16) ta tabbatar da tsaro daga hare-haren saƙon da aka zaɓa, bisa zaton cewa matsalar discrete logarithm tana da wahala, kuma maharin yana sarrafa mahalarta ƙasa da adadin ƙofar.

Bidiyo: [Menene Tabbacin Dijital na Ƙofa? Chelsea Komlo a Zcon3](https://youtu.be/cAfTTfblzoU?t=110).

## Yadda yake aiki

1. **Ƙirƙirar maɓalli.** Mahalarta *n* suna gudanar da tsarin ƙirƙirar maɓalli a rarrabe (DKG) don ƙirƙirar maɓallin tantancewa na bai ɗaya. Kowannensu yana samun rabon maɓalli na sirri da kuma rabon maɓallin tantancewa na jama'a.
2. **Samar da tabbaci.** Daga nan, kowane *t* daga cikin mahalarta *n* suna gudanar da tsarin samar da tabbaci na ƙofa tare, su samar da ingantaccen tabbacin dijital na Schnorr.

![FROST overview: key generation followed by threshold signing](/content-images/1634081807-frost-flexible-round-optimize-3697a713d9.webp)

## Misali

FROST yana kama da akwatin ajiya mai buɗewa ne kawai idan isassun masu riƙe da maɓallai masu izini suka juya maɓallan nasu tare. Ba a buƙatar kowane mai riƙe da maɓalli ba, sai dai adadin da aka kayyade, kamar kowane 3 daga cikin 5. Da zarar an buɗe shi, mai kallo daga waje ba zai iya gane waɗanne masu riƙe da maɓallan suka zo ba, ko kuma cewa mutane fiye da ɗaya ne suka shiga. Haka ma, rukuni na iya ba da izinin mu'amalar kudi ta Zcash tare, yayin da hanyar sadarwa ke ganin tabbacin dijital guda ɗaya na yau da kullum.

## Cikakken bayani

### Ƙirƙirar maɓalli (DKG)

Wannan mataki yana ƙirƙirar rabon maɓalli na sirri na dogon lokaci da kuma maɓallin tantancewa na haɗin gwiwa, kuma mahalarta *n* ne ke gudanar da shi.

- FROST ya ginu ne a kan DKG na Pedersen (GJKR03), wanda ke amfani da rabon sirri na Shamir da rabon sirri mai tabbaci na Feldman a matsayin ƙananan tsare-tsare.
- Kowane mahalarta yana aika proof na zero-knowledge na sirrinsa, wanda shi ma tabbacin dijital ne na Schnorr. Wannan yana ba da kariya daga hare-haren maɓalli na yaudara idan *t* ≥ *n*/2.
- A ƙarshe, ana samun maɓallin tantancewa na haɗin gwiwa `vk`. Kowane mahalarta Pᵢ yana riƙe da rabon sirri na dogon lokaci `(i, skᵢ)` da rabon maɓallin tantancewa `vkᵢ = skᵢ·G`. Sauran mahalarta suna amfani da `vkᵢ` don tantance rabon tabbacin dijital na Pᵢ, yayin da ɓangarorin waje ke amfani da `vk` don tabbatar da tabbatattun dijital daga rukunin.

### Samar da tabbaci na ƙofa

Wannan mataki yana amfani da rabon sirri na ƙari da sauya rabon don samar da lambar nonce ta kowane tabbacin dijital ba tare da ƙarin hulɗa ba. Haka kuma yana amfani da dabarun ɗaurewa don toshe sanannun hare-haren ƙirƙirar tabbaci na bogi ba tare da takaita gudanarwa a lokaci guda ba.

**Shirye-shirye tun da wuri (sau ɗaya, a sake amfani da su wajen tabbatattun dijital da dama).** Kowane mahalarta yana shirya ƙayyadadden adadin nau'i-nau'i na maki na elliptic curve (EC) don amfani daga baya.

![FROST preprocessing stage: each participant prepares pairs of elliptic curve points](/content-images/preprocess-5cbb14f892.webp)

**Zagayen samar da tabbaci na 1.** Kowane mahalarta Pᵢ yana ƙirƙirar nau'i-nau'i na lambar nonce na sirri `(dᵢ, eᵢ)` da maki EC masu dacewa da su `(Dᵢ, Eᵢ)`, sannan ya watsa maki ga kowa kuma ya adana nau'i-nau'in da ya karɓa.

**Zagayen samar da tabbaci na 2.** Wannan shi ne aikin da mahalarta *t* daga cikin *n* ke haɗa kai don ƙirƙirar tabbacin dijital. Babbar dabararsa ita ce rabon sirri na ƙari na *t*-daga-cikin-*t*, wanda ke hana ƙirƙirar tabbaci na bogi domin maharan ba za su iya haɗa rabon tabbaci daga ayyukan samar da tabbaci daban-daban ba, ko sake tsara masu samar da tabbaci ko maki da aka wallafa.

![FROST signing: participants combine signature shares into one Schnorr signature](/content-images/sign-402794d36a.webp)

Da zarar an ƙididdige ƙalubalen `c`, kowane mahalarta yana ƙididdige amsa `zᵢ` daga lambobin nonce da aka yi amfani da su sau ɗaya da kuma rabonsa na dogon lokaci (rabo mai digiri *t*−1 na maɓallin rukunin Shamir), sannan ya watsa `zᵢ`.

Karanta [cikakkiyar takardar binciken](https://eprint.iacr.org/2020/852.pdf).

## FROST a cikin faɗaɗɗen tsarin

- **[Coinbase](https://github.com/coinbase/kryptology/tree/master/pkg/dkg/frost)** ya gina nasa sigar don tsarinsa na samar da tabbaci na ƙofa. Ya cire matsayin mai tattara tabbaci, don haka kowane mahalarta yana tantance aikin sauran, sannan ya maye gurbin matakin shirye-shirye na amfani sau ɗaya da zagaye na uku na samar da tabbaci.
- **[ROAST](https://eprint.iacr.org/2022/550.pdf) (Blockstream)** ƙarin tsari ne da ke zagaye tsarin ƙofa kamar FROST, wanda aka gabatar don [Liquid sidechain](https://blog.blockstream.com/roast-robust-asynchronous-schnorr-threshold-signatures/). Yana tabbatar da cewa ƙungiyar masu samar da tabbaci masu gaskiya za ta iya samun ingantaccen tabbaci koyaushe, ko da akwai masu samar da tabbaci masu kawo cikas da kuma jinkirin hanyar sadarwa mai yawa.
- **IETF.** An wallafa sigar zagaye biyu a matsayin [RFC 9591](https://www.rfc-editor.org/rfc/rfc9591.html) a Yuni 2024, bayan nazari daga Ƙungiyar Bincike ta IRTF Crypto Forum. Wannan ya sa ya zama tsari mai ma'auni wanda manhajoji, na'urorin kwamfuta da ayyuka za su iya aiwatarwa.

## Abin da yake nufi ga Zcash

FROST yana ba ɓangarori da dama, a wurare daban-daban, damar sarrafa kuɗin da aka ɓoye masu kariya ta sirri (shielded) ZEC tare. Babu mutum guda da ke riƙe da maɓallin gaba ɗaya, kuma mu'amalar kudi tana kama da kowace mu'amalar kudi mai kariya ta sirri. Hakan yana kiyaye ƙaƙƙarfan kariya daga bin diddigin biyan kuɗi tare da rage bayanan sarkar tubalan da ake da su don nazari.

Yana tallafa wa masu samar da amana, taskar kuɗin DAO da ta ƙungiyoyi, masu kula da kadarori da sauran ayyukan da ba na ajiyar da kamfani ke kula da ita ba. Haka kuma ya dace sosai don sarrafa ikon kashewa da bayarwa dangane da Zcash kadarorin Zcash masu kariya ta sirri (ZSA).

Don sanin lokacin amfani da shi, abin da ake rasa ko samu da kuma kayan aikin da ke tallafa masa, ku karanta [FROST da Kula da Kuɗi ta Ƙofa](/zcash-tech/frost-threshold-custody). Don jagororin aiki mataki-mataki, ku duba jagororin [Zkool multisig](/guides/zkool-multisig) da na gwajin [YWallet FROST](/guides/ywallet-frost-demo).

## Kurakurai da ake yawan yi

- **Rikita FROST da multisig na gargajiya a kan blockchain**. Multisig na gargajiya na iya bayyana masu samar da tabbaci da dama ko kuma tabbatattun dijital da dama a kan blockchain. FROST yana samar da tabbacin dijital guda ɗaya na Schnorr, don haka ba za a iya bambance mu'amalar kudi da wadda aka samar da tabbacin dijital guda ɗaya ba.
- **Zaton cewa waɗanda ba su kai adadin ƙofa ba za su iya samar da tabbaci**. Mahalarta adadin ƙofa kawai (t-daga-cikin-n) ne za su iya samar da ingantaccen tabbaci idan suka haɗa kai; ƙaramin rukuni ba zai iya ba.
- **Zaton cewa FROST yana ɓoye komai daga wajen blockchain**. FROST yana kare tabbacin dijital a kan blockchain, amma masu samar da tabbaci har yanzu suna yin shawarwari a wajen blockchain, kuma hakan na buƙatar nasa matakan sirri da tsaro.

## Shafuka masu alaƙa

- [FROST da Kula da Kuɗi ta Ƙofa](/zcash-tech/frost-threshold-custody): lokacin amfani da shi da kayan aikin da ke tallafa masa.
- [Halo](/zcash-tech/halo): tsarin proof mara buƙatar amincewa da mai maimaita proof, wanda ake amfani da shi a Zcash pool na Orchard.
- [Maɓallan Kallo](/zcash-tech/viewing-keys): bayyana zababbun bayanai don mu'amalolin kudi masu kariya ta sirri.
- [Zcash Kadarorin Masu Kariya ta Sirri](/zcash-tech/zcash-shielded-assets): yadda FROST ke taimakawa wajen sarrafa ikon kashewa da bayarwa.
- [Zcash Daidaita Wallet](/zcash-tech/zcash-wallet-syncing): wani muhimmin ɓangare na kayan aikin sirrin kudi na Zcash.

## Ƙarin karatu

- [Coinbase: Tabbacin Dijital na Ƙofa](https://www.coinbase.com/blog/threshold-digital-signatures)
- [Shamir Rabon Sirri: bayani da misali](https://www.geeksforgeeks.org/shamirs-secret-sharing-algorithm-cryptography/)
- [Gajeren bidiyo kan tabbatattun dijital na Schnorr](https://youtu.be/r9hJiDrtukI?t=19)
